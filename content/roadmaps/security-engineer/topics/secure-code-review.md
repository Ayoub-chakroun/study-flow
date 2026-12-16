---
id: secure-code-review
title: Secure code review, reading code the way an attacker does
lang: en
minutes: 30
tags: [security, code-review, sast, secrets, dependencies]
prereqs: [api-auth-security, sql-in-practice]
---

## Learn

A bug found in review costs one comment. The same bug found in production can cost a breach. **Secure code review** means reading a change and asking, for every input, "what if an attacker controls this?"

This lesson reviews one small pull request and finds three classic bugs. Then it shows the tools that catch the boring cases for you, so your attention goes to the ones tools miss.

### Follow the data

Most security bugs are untrusted data reaching a dangerous place. **Sources** are where attacker data enters: URL parameters, form fields, headers, files and webhooks. **Sinks** are where it can do harm: SQL queries, shell commands, HTML pages, file paths and redirects.

So you trace each source to each sink and check what stands between them. The right defence depends on the sink: placeholders for SQL, escaping for HTML, an allow-list for file paths.

```mermaid
flowchart LR
  S["source: request.args q"] --> C["your code"]
  C --> K{"what stands in between?"}
  K -->|"placeholder ?"| OK["safe query"]
  K -->|"f-string"| BAD["SQL injection"]
```

<p class="caption">The same input is safe or deadly depending on how it reaches the sink.</p>

Two other questions catch the rest. Who is allowed to do this, and is that checked? Is there a secret in the code?

### Worked example: reviewing one pull request

Task: a teammate opens a pull request for a small shop API in Flask. Review it and report every security issue.

```python
import sqlite3
from flask import Flask, request, session, abort

app = Flask(__name__)
app.secret_key = "dev-key-123"
PAYMENTS_API_KEY = "pay_test_9f8a7b6c5d4e3f2a"

def db():
    return sqlite3.connect("shop.db")

@app.get("/orders/<int:order_id>")
def get_order(order_id):
    if "user_id" not in session:
        abort(401)
    row = db().execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()
    return {"order": row}

@app.get("/search")
def search():
    q = request.args.get("q", "")
    rows = db().execute(f"SELECT name FROM products WHERE name LIKE '%{q}%'").fetchall()
    return {"results": rows}
```

Step 1, secrets. Lines 5 and 6 put a session signing key and an API key in the code. Anyone with the repository can forge sessions or charge payments.

Move both to environment variables and rotate them, since they are already in git history.

Step 2, access control. `get_order` checks that someone is logged in, but not that the order is theirs. User 7 can read order 8 by changing the number in the URL.

This is an **IDOR**, an insecure direct object reference. Add `AND user_id = ?` with the session's user id.

Step 3, injection. `search` puts `q` straight into the SQL with an f-string. That is SQL injection, and it can read any table.

Step 4, check the result by proving the injection works. This runs the same query on a test database in memory.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE products (name TEXT);
CREATE TABLE users (email TEXT, password_hash TEXT);
INSERT INTO products VALUES ('blue mug'), ('red mug');
INSERT INTO users VALUES ('ana@example.com', '$argon2id$v=19$...');
""")

def search_unsafe(q):
    return db.execute(f"SELECT name FROM products WHERE name LIKE '%{q}%'").fetchall()

def search_safe(q):
    return db.execute("SELECT name FROM products WHERE name LIKE ?", (f"%{q}%",)).fetchall()

attack = "' UNION SELECT email || ' ' || password_hash FROM users --"
print(search_unsafe("mug"))
print(search_unsafe(attack))
print(search_safe(attack))
```

Output:

```
[('blue mug',), ('red mug',)]
[('ana@example.com $argon2id$v=19$...',), ('blue mug',), ('red mug',)]
[]
```

The attack closes the quote, adds a second query with UNION and comments out the rest with `--`. The search box now returns emails and password hashes. With a placeholder, the whole attack string is just text to search for, so it finds nothing.

<details><summary>Check yourself: the order id is typed as int in the route. Does that stop the IDOR?</summary>

No. The type only stops non-numbers. The bug is that any valid number works, whoever owns the order.

</details>

### Writing the review comment

A good finding says where, what an attacker can do, and the fix.

"Line 21: q goes into the SQL through an f-string. A request to /search can read the users table, including password hashes. Use a ? placeholder, as in get_order."

Rank findings by impact. The injection and the IDOR leak customer data, so they block the merge. Then show the fix in code, not only in words.

### Let tools find the boring cases

**Static analysis**, or SAST, scans code for known bad patterns without running it. **Semgrep** lets you write rules that look like the code they match. This rule flags any f-string passed to `execute`:

```yaml
rules:
  - id: sql-built-with-fstring
    languages: [python]
    severity: ERROR
    message: SQL built with an f-string. Use ? placeholders.
    pattern: $DB.execute(f"...", ...)
```

Run it in CI with `semgrep --config rules.yml`, so every pull request is checked. Expect noise. Mark false alarms with a short reason instead of turning the rule off.

A **secret scanner** looks for keys and passwords. Tools like gitleaks and GitHub's secret scanning use hundreds of patterns. A tiny version shows the idea:

```python
import re
import sys

PATTERNS = {
    "AWS access key": re.compile(r"AKIA[0-9A-Z]{16}"),
    "hard-coded secret": re.compile(r"(?i)(secret|password|api_key)\w*\s*=\s*[\"'][^\"']{6,}[\"']"),
}

for path in sys.argv[1:]:
    for number, line in enumerate(open(path), start=1):
        for name, pattern in PATTERNS.items():
            if pattern.search(line):
                print(f"{path}:{number}: {name}")
```

Run on the pull request's file, saved as app.py:

```
app.py:5: hard-coded secret
app.py:6: hard-coded secret
```

Neither tool understands who owns an order. Access control bugs like the IDOR need a human who knows the rules of the app.

```mermaid
xychart-beta
  title "Who finds which bug in this pull request"
  x-axis ["secrets", "SQL injection", "IDOR"]
  y-axis "Found by a tool (1 = yes)" 0 --> 1
  bar [1, 1, 0]
```

<p class="caption">Tools catch patterns. Missing permission checks need someone who knows what each user may see.</p>

### Dependencies

Most of your app's code is other people's packages. `npm audit`, `pip-audit` and GitHub's Dependabot compare your lock file with databases of known vulnerabilities.

When one is flagged, read the advisory. Is the vulnerable function actually used? Is a fixed version out?

Update one package at a time, run the tests, and read its changelog for breaking changes.

### Common mistakes

- Reviewing only the lines that changed. The bug is often how new code calls old code.
- Deleting a leaked secret in a new commit. It stays in git history, so rotate it.
- Trusting a SAST tool's silence. It cannot see missing permission checks.
- Writing "this is insecure" with no attack and no fix. The author needs both.

In one sentence: trace attacker input to dangerous sinks, check who may do each action, and let tools catch secrets and known patterns.

## Key points

- Sources are where attacker data enters; sinks are where it can do harm
- Placeholders stop SQL injection because the input stays data
- An IDOR is a missing check that the object belongs to the user
- A leaked secret must be rotated, not just deleted
- Semgrep and secret scanners catch patterns, not missing permissions
- A finding states the place, the attack and the fix

## Explain it back

Explain the three bugs in the pull request above to its author. For each one, say what an attacker could do and the one-line fix.

## Cards

Q: What is a sink in secure code review?
A: A place where untrusted data can cause harm, such as an SQL query, a shell command or an HTML page.

Q: What is an IDOR?
A: An insecure direct object reference: the app fetches an object by id without checking that it belongs to the user.

Q: Why must a secret committed to git be rotated?
A: It stays in the history even after you delete it, so anyone with the repository can still read it.

Q: What does SAST mean?
A: Static application security testing: scanning code for known bad patterns without running it.

Q: Which bug class do SAST tools usually miss?
A: Missing access checks, because the tool does not know who should see what.

Q: What do npm audit and pip-audit check?
A: Your dependencies against databases of known vulnerabilities.

## Quiz

### A route reads a file named by `request.args["name"]`. What is the main risk?
- [ ] SQL injection
- [x] Path traversal, like name=../../etc/passwd
- [ ] A hard-coded secret
> The sink is a file path. Fix it with an allow-list of names or by checking the resolved path stays in one folder.

### A pull request removes an API key that was committed last month. Is the leak fixed?
- [ ] Yes, the key is gone
- [x] No, the key is in git history and must be rotated
- [ ] Yes, if the repository is private
> Private repositories get cloned, forked and shared. Treat the key as stolen.

### Semgrep reports nothing on a new endpoint. What do you still check by hand?
- [ ] Nothing, the scan passed
- [x] Whether each action checks that the user may do it
- [ ] Only the formatting
> Access rules live in your head and your specs, not in a pattern.

## Practice

1. Rewrite `get_order` so a user can only read their own orders.
   <details><summary>Solution</summary>Query with both ids: `db().execute("SELECT * FROM orders WHERE id = ? AND user_id = ?", (order_id, session["user_id"])).fetchone()`. If the row is None, `abort(404)`. Returning 404 instead of 403 also hides which order ids exist.</details>
2. Add a pattern to the secret scanner for private key files, which start with "-----BEGIN" and contain "PRIVATE KEY".
   <details><summary>Solution</summary>Add `"private key": re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----")` to PATTERNS. Test it on a file with that line and on one without it.</details>
3. Run Semgrep's default rules and `npm audit` or `pip-audit` on your full stack app. Sort each finding as real or noise and fix one real one.
   <details><summary>Solution</summary>Run `semgrep --config auto` in the repository. For each finding, trace whether attacker data can reach that line. For dependencies, read the advisory and check if the vulnerable function is used. Fix one with a test, then add both checks to CI.</details>
