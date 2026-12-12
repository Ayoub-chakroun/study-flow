---
id: api-auth-security
title: Logins and web security
lang: en
minutes: 30
tags: [security, auth, owasp, backend]
prereqs: [http-rest-apis]
---

## Learn

Any API on the internet gets attacked within days, mostly by bots trying known tricks. You do not need to be an expert. You need to block the common attacks every time.

### Two questions: who are you, and what may you do?

- **Authentication** checks who you are, with a password, a code or a login with Google.
- **Authorisation** checks what you may do. A customer may see their own orders, an admin may see all of them.

Most real breaches are authorisation bugs. The user is logged in, but the code forgets to check that order 812 belongs to them.

```mermaid
flowchart LR
  R[Request] --> A{Who are you? Valid session or token}
  A -- no --> U[401 Unauthorized]
  A -- yes --> B{May you do this? Owner or admin}
  B -- no --> F[403 Forbidden]
  B -- yes --> OK[Run the action]
```

<p class="caption">Every request passes both checks. Most real breaches skip the second one.</p>

### Storing passwords

Never store a password, and never encrypt it either. Store a **slow, salted hash**.

```java
// Spring Security
PasswordEncoder encoder = new BCryptPasswordEncoder();
String hash = encoder.encode(rawPassword);          // store this
boolean ok = encoder.matches(attempt, hash);        // check at login
```

A hash cannot be turned back into the password. A salt makes two equal passwords give different hashes. Slow algorithms (bcrypt, Argon2) make guessing millions of passwords too expensive. SHA-256 alone is too fast.

### Staying logged in: sessions or tokens

| | Session cookie | Token (often a JWT) |
| --- | --- | --- |
| What the client holds | A random id in a cookie | A signed token |
| Where the truth lives | The server's session store | Inside the token |
| Log out everywhere | Easy, delete the session | Hard until it expires |
| Good for | Websites | Mobile apps, service to service |

For a website, a session cookie with the `HttpOnly`, `Secure` and `SameSite` flags is the simplest safe choice.

### The attacks you must block

| Attack | What happens | Defence |
| --- | --- | --- |
| SQL injection | Input becomes part of a query | Parameterised queries, always |
| Broken access control | User reads another user's data | Check ownership on every request |
| XSS | Attacker's script runs in your page | Escape output, never insert raw HTML |
| CSRF | Another site makes the browser send a request with your cookie | SameSite cookies and CSRF tokens |
| Brute force | Bots try many passwords | Rate limits and lockouts |
| Leaked secrets | Keys pushed to GitHub | Environment variables, secret scanning |

### Worked example: SQL injection

```java
// Dangerous: the input is pasted into the SQL text
String sql = "SELECT * FROM users WHERE email = '" + email + "'";
```

1. The attacker types `' OR '1'='1` as the email.
2. The query becomes `... WHERE email = '' OR '1'='1'`.
3. That is true for every row, so the attacker gets every user.

```java
// Safe: the input is sent separately as a value
PreparedStatement st = conn.prepareStatement("SELECT * FROM users WHERE email = ?");
st.setString(1, email);
```

### Worked example: checking ownership

```java
@GetMapping("/orders/{id}")
Order get(@PathVariable long id, @AuthenticationPrincipal User me) {
    Order o = orders.findById(id).orElseThrow(NotFound::new);
    if (!o.customerId().equals(me.id()) && !me.isAdmin()) throw new Forbidden();
    return o;
}
```

Without the `if`, any logged-in user can read any order by changing the number in the URL.

<details><summary>Check yourself: a logged-in user changes /orders/812 to /orders/813 and sees someone else's order. Which kind of bug is it?</summary>

An authorisation bug. The user really is who they say, but the code never checks that order 813 belongs to them. Check ownership (or the admin role) on every request and refuse otherwise.

</details>

### Common mistakes

- Validating input only in the browser. Attackers skip your page and call the API directly.
- Detailed error messages like "no user with that email". They tell attackers which emails exist.
- Committing `.env` files. Removing them later does not remove them from Git history, so rotate the key.

In one sentence: hash passwords slowly, check ownership on every request, and never build queries or HTML from raw input.

## Key points

- Authentication is who you are; authorisation is what you may do
- Store passwords with bcrypt or Argon2, never plain or encrypted
- Parameterised queries stop SQL injection
- Check that the user owns the data on every request
- Secrets live in environment variables, never in Git

## Explain it back

Explain to a friend why storing passwords with SHA-256 is not enough, and what to use instead.

## Cards

Q: Authentication or authorisation: checking that order 812 belongs to the logged-in user?
A: Authorisation.

Q: Why use bcrypt instead of SHA-256 for passwords?
A: bcrypt is slow on purpose and salted, so guessing many passwords takes far too long.

Q: How do you prevent SQL injection?
A: Use parameterised queries (prepared statements), never string concatenation.

Q: What is XSS?
A: Cross-site scripting: an attacker's script runs in your page because you inserted their input as HTML.

Q: What do the HttpOnly, Secure and SameSite cookie flags do?
A: HttpOnly hides the cookie from JavaScript, Secure sends it only over HTTPS, SameSite stops other sites sending it.

Q: You pushed an API key to GitHub and deleted it in the next commit. Is it safe?
A: No. It stays in the history. Revoke it and make a new one.

## Quiz

### Where must input validation happen?
- [ ] Only in the browser
- [x] On the server, and in the browser too for a nicer experience
- [ ] Only in the database
> Attackers can call your API without your page.

### A logged-in user changes /orders/5 to /orders/6 and sees someone else's order. What is the bug?
- [ ] SQL injection
- [x] Missing authorisation check
- [ ] XSS

### Which is a safe way to store passwords?
- [ ] AES encryption with a key in the config
- [ ] SHA-256 hash
- [x] bcrypt or Argon2 hash

## Practice

1. Look at this code and fix it: `db.query("DELETE FROM carts WHERE id = " + req.params.id)`.
   <details><summary>Solution</summary>Use a parameter: `db.query("DELETE FROM carts WHERE id = $1 AND user_id = $2", [req.params.id, currentUser.id])`. The parameter stops injection and the user check stops deleting other people's carts.</details>

2. Write the login error message your API should send for a wrong email and for a wrong password.
   <details><summary>Solution</summary>The same message for both, like "Email or password is wrong", so attackers cannot learn which emails exist.</details>
