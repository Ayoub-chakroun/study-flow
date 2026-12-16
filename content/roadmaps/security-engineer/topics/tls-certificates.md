---
id: tls-certificates
title: TLS and certificates, what the padlock really proves
lang: en
minutes: 30
tags: [security, tls, certificates, networking]
prereqs: [dns-mail, linux-shell]
---

## Learn

Almost every connection you defend is wrapped in TLS, the protocol behind https. It does three jobs: it hides the data, it detects any change on the way, and it proves which server you reached. The third job is the one people misunderstand, and attackers rely on that.

This lesson builds a tiny certificate authority on your own machine. Then it opens a real TLS connection and watches one succeed and one fail.

### What TLS protects, and what it doesn't

TLS gives **confidentiality**: someone on the network sees only scrambled bytes. It gives **integrity**: a changed byte breaks the connection. It gives **authentication**: the server proves it holds the key for the name you asked for.

It does not prove the site is honest. A phishing site at shop-login.example can get a valid certificate for its own name. The padlock only says "you are really talking to shop-login.example".

### The handshake in TLS 1.3

Before any data flows, client and server agree on keys. In TLS 1.3 this takes one round trip.

```mermaid
sequenceDiagram
  participant C as Client
  participant S as Server
  C->>S: ClientHello (versions, ciphers, key share)
  S->>C: ServerHello (chosen cipher, key share)
  Note over C,S: both now compute the same secret keys
  S->>C: Certificate, CertificateVerify, Finished (encrypted)
  C->>S: Finished (encrypted)
  C->>S: application data, like the HTTP request
```

<p class="caption">The key shares create a shared secret that no observer can compute. The certificate then proves who the server is.</p>

The **key share** is half of a Diffie-Hellman exchange. Both sides mix their own secret with the other's share and get the same key. Someone who records the traffic sees both shares and still cannot get the key.

**CertificateVerify** is the server signing the handshake with its private key. Only the real key holder can make that signature. That is what ties the connection to the certificate.

<details><summary>Check yourself: an attacker copies a site's certificate onto their own server. Can they pass the handshake?</summary>

No. The certificate is public, but CertificateVerify needs the matching private key. Without it, the signature check fails.

</details>

### What a certificate is

A **certificate** is a signed statement: "this public key belongs to this name, until this date". The signer is a **certificate authority**, or CA. Before signing, the CA checks that the requester controls the domain, often by asking them to serve a file on it.

Your browser and operating system ship with a list of trusted root CAs. A site's certificate is usually signed by an intermediate CA, which is signed by a root. The client checks each signature up the **chain** until it reaches a root it trusts.

The client also checks that the name you asked for is in the certificate's Subject Alternative Name list, and that today is inside its dates.

### Worked example: your own CA and a real handshake

Task: make a lab CA, give a site called shop.lab a certificate, then connect with Python as shop.lab and as bank.lab.

Step 1, make the CA. It is a key and a self-signed certificate marked as allowed to sign others.

```bash
openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes \
  -keyout ca.key -out ca.crt -days 365 -subj "/CN=Study Lab CA" \
  -addext "basicConstraints=critical,CA:TRUE" \
  -addext "keyUsage=critical,keyCertSign,cRLSign"
```

Step 2, make the site's key and a signing request, then have the CA sign it for the name shop.lab.

```bash
openssl req -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes \
  -keyout site.key -out site.csr -subj "/CN=shop.lab"
printf "subjectAltName=DNS:shop.lab\nkeyUsage=critical,digitalSignature\nextendedKeyUsage=serverAuth\nauthorityKeyIdentifier=keyid\n" > ext.txt
openssl x509 -req -in site.csr -CA ca.crt -CAkey ca.key -CAcreateserial \
  -out site.crt -days 90 -extfile ext.txt
```

Step 3, read the certificate and check its chain.

```bash
openssl x509 -in site.crt -noout -subject -issuer -ext subjectAltName
openssl verify -CAfile ca.crt site.crt
```

Output:

```
subject=CN = shop.lab
issuer=CN = Study Lab CA
X509v3 Subject Alternative Name: 
    DNS:shop.lab
site.crt: OK
```

Without `-CAfile ca.crt`, the same check fails with "unable to get local issuer certificate". Your system does not trust the lab CA, and that is correct.

Step 4, run a TLS server and connect to it twice, once as each name.

```python
import socket
import ssl
import threading

server_ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
server_ctx.load_cert_chain("site.crt", "site.key")

listener = socket.create_server(("127.0.0.1", 0))
port = listener.getsockname()[1]

def serve():
    for _ in range(2):
        conn, _ = listener.accept()
        try:
            with server_ctx.wrap_socket(conn, server_side=True) as tls:
                tls.sendall(b"hello over TLS")
        except ssl.SSLError:
            pass

threading.Thread(target=serve, daemon=True).start()

client_ctx = ssl.create_default_context(cafile="ca.crt")

for name in ("shop.lab", "bank.lab"):
    try:
        with socket.create_connection(("127.0.0.1", port)) as raw:
            with client_ctx.wrap_socket(raw, server_hostname=name) as tls:
                print(name, tls.version(), tls.recv(100))
    except ssl.SSLCertVerificationError as err:
        print(name, "refused:", err.verify_message)
```

Output:

```
shop.lab TLSv1.3 b'hello over TLS'
bank.lab refused: Hostname mismatch, certificate is not valid for 'bank.lab'.
```

Check the result. It is the same server, the same key and the same valid chain. Only the name changed, and the client refused.

That name check is what stops a stolen certificate for one site being used for another.

```mermaid
flowchart TD
  R["Study Lab CA (trusted by the client)"] -->|signs| L["shop.lab certificate"]
  L --> Q1{"asked for shop.lab?"}
  Q1 -->|yes| OK["connection allowed"]
  Q1 -->|"no, bank.lab"| NO["refused: hostname mismatch"]
```

<p class="caption">A valid chain is not enough. The name you asked for must be in the certificate.</p>

<details><summary>Check yourself: a script uses `verify=False` to get past a certificate error. What did it give up?</summary>

Authentication. Anyone on the network can now pretend to be the server, read the traffic and change it. The encryption is still there, but with the wrong party.

</details>

### What defenders look at

On your own servers, find which ports are open with `nmap`, then check each TLS service. Look for old versions like TLS 1.0, weak ciphers and certificates near expiry. Tools like `testssl.sh` report all of these.

In Wireshark, TLS 1.3 traffic shows the ClientHello in clear text, including the **SNI**, the server name the client asked for. Everything after ServerHello is encrypted. So a network monitor can see which site you visit, but not what you read there.

**Certificate Transparency** logs are public lists of every certificate issued. Watching them for your domains shows you a certificate someone got for your name without asking you.

### Common mistakes

- Turning off verification "just for testing" and shipping it.
- Thinking the padlock means a site is safe. It only proves the name.
- Letting certificates expire. Automate renewal, for example with Let's Encrypt.
- Leaving a private key readable by every user, or committing it to git.

In one sentence: TLS agrees on secret keys, a certificate binds a key to a name, and the client must check the chain, dates and name.

## Key points

- TLS gives confidentiality, integrity and server authentication
- TLS 1.3 agrees on keys in one round trip with key shares
- CertificateVerify proves the server holds the private key
- A certificate binds a public key to a name, signed by a CA
- Clients check the chain, the dates and the hostname
- The padlock proves the name, not that the site is honest

## Explain it back

Explain why bank.lab was refused even though the certificate was valid and signed by a trusted CA. Then explain what an attacker gains when a client skips that check.

## Cards

Q: What three things does TLS provide?
A: Confidentiality, integrity and authentication of the server.

Q: What does a certificate say?
A: That a public key belongs to a name until a date, signed by a certificate authority.

Q: What does CertificateVerify prove in the handshake?
A: That the server holds the private key matching its certificate.

Q: What three checks does a client make on a certificate?
A: The chain up to a trusted root, the validity dates and that the hostname matches.

Q: What is SNI?
A: The server name the client sends in the ClientHello. It is visible on the network.

Q: What are Certificate Transparency logs?
A: Public lists of issued certificates, used to spot certificates issued for your domain without your knowledge.

## Quiz

### A phishing site shows a valid padlock. What does that prove?
- [ ] The site belongs to a real bank
- [x] Traffic is encrypted to the server named in the address bar
- [ ] The site has been checked for malware
> A CA only checks control of the domain name, not who runs the site or what it does.

### Which part of a TLS 1.3 connection can a network monitor read?
- [ ] The HTTP path and cookies
- [x] The ClientHello, including the server name
- [ ] The certificate's private key
> Everything after the ServerHello is encrypted, but the ClientHello is not.

### `openssl verify site.crt` fails with "unable to get local issuer certificate". What is the most likely cause?
- [ ] The certificate's private key is wrong
- [x] The CA that signed it is not in the trusted list given to the check
- [ ] The hostname does not match
> verify checks the chain. It does not know the hostname or the private key.

## Practice

1. Make a certificate for shop.lab that also covers `www.shop.lab`, then connect as both names.
   <details><summary>Solution</summary>Change the first line of ext.txt to `subjectAltName=DNS:shop.lab,DNS:www.shop.lab`, sign again, and add `www.shop.lab` to the names in the Python loop. Both connect with TLSv1.3.</details>
2. Sign a certificate with `-days 0`, or check one with `openssl x509 -noout -dates`. How does the client react to an expired certificate?
   <details><summary>Solution</summary>`-dates` prints notBefore and notAfter. Once notAfter has passed, the Python client refuses with a "certificate has expired" message. Servers should renew well before that date, automatically.</details>
3. In your lab, capture one https request with Wireshark. Find the ClientHello and read the server name and the offered TLS versions.
   <details><summary>Solution</summary>Filter with `tls.handshake.type == 1`. Open the ClientHello, then the server_name and supported_versions extensions. Notice that after ServerHello the records show only as Application Data.</details>
