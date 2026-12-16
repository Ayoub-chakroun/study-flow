---
id: sockets-poll-server
title: Sockets and poll, one process serving many clients
lang: en
minutes: 35
tags: [systems, linux, sockets, poll, strace]
prereqs: [system-calls-processes]
---

## Learn

Every server, from a database to a game backend, starts with the same few system calls. It opens a socket, waits for clients, reads requests and writes answers. The hard part is serving many clients at once without one slow client blocking everyone.

This lesson builds a TCP echo server in C that serves many clients from one thread with `poll`. Then it watches the server's system calls with `strace`.

### A socket is a file descriptor

A **socket** is one end of a network connection. Like a file, the kernel gives it to you as a **file descriptor**, a small integer. You use `read` and `write` on it, exactly as on a file.

A server needs two kinds. The **listening socket** only accepts new connections. Each `accept` call returns a new connected socket for one client.

```mermaid
sequenceDiagram
  participant S as Server
  participant K as Kernel
  participant C as Client
  S->>K: socket, bind to port 7000, listen
  C->>K: connect to port 7000
  S->>K: accept
  K-->>S: new fd 4 for this client
  C->>K: send "ping"
  S->>K: read(4)
  S->>K: write(4, "ping")
  K-->>C: "ping"
```

<p class="caption">The listening socket hands out one new descriptor per client. Data then flows through that descriptor.</p>

### Why one blocking read is not enough

`read` on a socket **blocks**: it waits until data arrives. If the server calls `read` on client A and A is silent, client B waits too, even with data ready.

There are three common fixes.

A thread per client is simple but costly with thousands of clients. **Non-blocking I/O with readiness**, using `poll` or `epoll`, lets one thread wait on many descriptors at once. A third family, `io_uring`, submits work and collects results, but it is newer and harder.

`poll` takes a list of descriptors and the events you care about. It sleeps until at least one is ready, then marks which ones in `revents`.

<details><summary>Check yourself: poll says the listening socket is readable. What does that mean?</summary>

A new client is waiting to be accepted. Calling `accept` now will return at once instead of blocking.

</details>

### Worked example: an echo server with poll

Task: write a server on port 7000 that echoes back whatever each client sends. It must serve many clients from one thread.

Step 1, open, bind and listen. `SO_REUSEADDR` lets you restart the server at once without waiting for old connections to clear.

Step 2, keep an array of `pollfd`, with the listening socket in slot 0. Loop: call `poll`, then handle every descriptor marked ready.

Step 3, for the listener, `accept` and add the new client. For a client, `read`. A result of 0 means the client closed the connection, so close it and remove it.

```c
#include <arpa/inet.h>
#include <poll.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>

#define MAX_FDS 64

int main(void) {
    int listener = socket(AF_INET, SOCK_STREAM, 0);
    int yes = 1;
    setsockopt(listener, SOL_SOCKET, SO_REUSEADDR, &yes, sizeof yes);
    struct sockaddr_in addr = {0};
    addr.sin_family = AF_INET;
    addr.sin_port = htons(7000);
    addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    if (bind(listener, (struct sockaddr *)&addr, sizeof addr) < 0) { perror("bind"); return 1; }
    listen(listener, 16);

    struct pollfd fds[MAX_FDS];
    int count = 1;
    fds[0].fd = listener;
    fds[0].events = POLLIN;

    for (;;) {
        poll(fds, count, -1);                      /* sleep until some socket is ready */
        for (int i = 0; i < count; i++) {
            if (!(fds[i].revents & POLLIN)) continue;
            if (fds[i].fd == listener) {           /* a new client is waiting */
                int client = accept(listener, NULL, NULL);
                if (count < MAX_FDS) {
                    fds[count].fd = client;
                    fds[count].events = POLLIN;
                    count++;
                    printf("client %d connected, %d open\n", client, count - 1);
                } else {
                    close(client);
                }
            } else {                               /* data, or a closed connection */
                char buf[256];
                ssize_t n = read(fds[i].fd, buf, sizeof buf);
                if (n <= 0) {
                    printf("client %d left\n", fds[i].fd);
                    close(fds[i].fd);
                    fds[i] = fds[--count];         /* move the last entry into this slot */
                    i--;
                } else {
                    if (write(fds[i].fd, buf, n) < 0)  /* echo it back */
                        perror("write");
                }
            }
        }
        fflush(stdout);
    }
}
```

Step 4, test it with three clients that send in reverse order, from a Python script.

```python
import socket

clients = [socket.create_connection(("127.0.0.1", 7000)) for _ in range(3)]
for number, sock in reversed(list(enumerate(clients))):
    sock.sendall(f"hello from {number}".encode())
for number, sock in enumerate(clients):
    print(number, sock.recv(100).decode())
for sock in clients:
    sock.close()
```

```bash
gcc -O2 -Wall server.c -o server
./server &
python3 client.py
```

The client prints:

```
0 hello from 0
1 hello from 1
2 hello from 2
```

And the server prints:

```
client 4 connected, 1 open
client 5 connected, 2 open
client 6 connected, 3 open
client 4 left
client 6 left
client 5 left
```

Check the result. Three clients were open at the same time in one process, and each got its own message back. Descriptors start at 4 because 0, 1 and 2 are the standard streams and 3 is the listener.

<details><summary>Check yourself: why does the loop do i-- after removing a client?</summary>

The last entry was moved into slot i. Without i--, the loop would skip that moved entry in this round.

</details>

### Watching it with strace

`strace` prints every system call a program makes. Run the server under it and connect once with a client that sends "ping".

```bash
strace -e trace=poll,accept,read,write -o trace.txt ./server
```

The interesting lines of trace.txt:

```
poll([{fd=3, events=POLLIN}], 1, -1)    = 1 ([{fd=3, revents=POLLIN}])
accept(3, NULL, NULL)                   = 4
write(1, "client 4 connected, 1 open\n", 27) = 27
poll([{fd=3, events=POLLIN}, {fd=4, events=POLLIN}], 2, -1) = 1 ([{fd=4, revents=POLLIN}])
read(4, "ping", 256)                    = 4
write(4, "ping", 4)                     = 4
poll([{fd=3, events=POLLIN}, {fd=4, events=POLLIN}], 2, -1) = 1 ([{fd=4, revents=POLLIN}])
read(4, "", 256)                        = 0
write(1, "client 4 left\n", 14)         = 14
poll([{fd=3, events=POLLIN}], 1, -1
```

The whole story is there. poll wakes for the listener, accept returns 4, poll wakes for 4, read gets "ping" and write sends it back. The read that returns 0 is the client closing.

```mermaid
flowchart LR
  P["poll: wait on all fds"] --> Q{"which fd is ready?"}
  Q -->|listener| A["accept, add the new fd"]
  Q -->|client| R["read"]
  R -->|"0 bytes"| X["close, remove the fd"]
  R -->|data| W["write it back"]
  A --> P
  X --> P
  W --> P
```

<p class="caption">The event loop. Real servers like Redis and nginx are bigger versions of this cycle.</p>

### From poll to epoll

`poll` passes the whole list to the kernel on every call, so its cost grows with the number of clients. With 10,000 mostly idle clients that adds up. **epoll** on Linux keeps the list inside the kernel and returns only the ready descriptors.

The loop looks the same: `epoll_create1` once, `epoll_ctl` to add or remove a descriptor, and `epoll_wait` in place of `poll`. macOS and the BSDs have `kqueue` for the same job.

### Common mistakes

- Ignoring partial writes. `write` can send fewer bytes than asked, so loop or buffer the rest.
- Assuming one read returns one whole message. TCP is a stream, so a message can arrive in pieces or several together. Add a length prefix or a delimiter.
- Forgetting to close descriptors, until the process hits its limit and `accept` fails.
- Doing slow work, like disk reads, inside the event loop, which freezes every client.

In one sentence: a socket is a file descriptor, poll or epoll tells one thread which ones are ready, and strace shows every system call.

## Key points

- A listening socket accepts; each accept returns a new descriptor per client
- read returns 0 when the other side closed the connection
- poll sleeps until any descriptor in a list is ready
- epoll keeps the list in the kernel and scales to many idle clients
- TCP is a stream, so you must frame your messages yourself
- strace shows every system call with its arguments and result

## Explain it back

Using the strace output, explain what the server did from the moment the client connected to the moment it left, naming each system call.

## Cards

Q: What does accept return?
A: A new file descriptor connected to one client.

Q: What does read returning 0 on a socket mean?
A: The other side closed the connection.

Q: What does poll do?
A: It sleeps until at least one descriptor in a list is ready, then marks which ones.

Q: Why does epoll scale better than poll?
A: The kernel keeps the list of descriptors and returns only the ready ones, instead of scanning the whole list on every call.

Q: Why must a TCP server frame its messages?
A: TCP is a byte stream, so one read can hold part of a message or several messages.

Q: What does strace show?
A: Every system call a program makes, with its arguments and return value.

## Quiz

### A client sends "hello" and "world" quickly. The server's first read returns "helloworld". Is that a bug in TCP?
- [ ] Yes, TCP lost the message boundary by mistake
- [x] No, TCP is a stream and never keeps message boundaries
- [ ] No, but it only happens on localhost
> Add a delimiter like a newline, or a length prefix, to split messages.

### One thread calls a blocking read on a silent client. What happens to the other clients?
- [x] They wait, because the thread is stuck in that read
- [ ] They are served by the kernel
- [ ] They are disconnected
> That is why servers use poll, epoll or one thread per client.

### Why do the first client descriptors start at 4 in this server?
- [ ] Linux reserves 0 to 3 for sockets
- [x] 0, 1 and 2 are stdin, stdout and stderr, and 3 is the listening socket
- [ ] poll numbers them from 4
> The kernel always hands out the lowest free number.

## Practice

1. Change the server so it closes a client that sends the word "quit".
   <details><summary>Solution</summary>After a successful read, check `n >= 4 && memcmp(buf, "quit", 4) == 0`. If so, close the descriptor and remove it from the array the same way as when read returns 0, including the i-- step.</details>
2. Turn the echo server into a tiny key-value store: "SET k v" stores a value and "GET k" returns it, one command per line.
   <details><summary>Solution</summary>Keep a per-client buffer and append each read to it. Split on newlines and handle only complete lines. Store pairs in a small array or hash table. Reply "OK" to SET and the value or "NOT FOUND" to GET.</details>
3. Rewrite the loop with epoll and test it with 500 clients from a Python script.
   <details><summary>Solution</summary>Call `epoll_create1(0)` and add the listener with `epoll_ctl(EPOLL_CTL_ADD)`. Loop on `epoll_wait`, which fills an array of ready events. Add each accepted client the same way and remove it with `EPOLL_CTL_DEL` before closing. Raise the open-file limit with `ulimit -n` if accept starts failing.</details>
