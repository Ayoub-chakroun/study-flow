---
id: linux-shell
title: Linux and the shell
lang: en
minutes: 25
tags: [linux, shell, devops]
prereqs: []
---

## Learn

Almost every server runs Linux, and you manage it by typing commands. Learning the shell once saves you hours every week, on servers and on your own computer.

### Moving around and looking

| Command | Does |
| --- | --- |
| `pwd` | Shows where you are |
| `ls -la` | Lists files, including hidden ones, with details |
| `cd /var/log` | Goes to a folder (`cd ..` goes up, `cd ~` goes home) |
| `cat`, `less` | Shows a file (`less` lets you scroll, `q` quits) |
| `tail -f app.log` | Follows a log as lines are added |
| `find . -name "*.yml"` | Finds files by name |
| `grep -rn "ERROR" /var/log/app` | Finds text inside files, with line numbers |

### Pipes: small tools joined together

The `|` sends one command's output into the next. This is the main idea of the shell.

```bash
# The 5 IP addresses that hit the server most often
cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head -5
```

`>` writes output to a file, `>>` adds to the end, `2>` sends errors somewhere else.

```mermaid
flowchart LR
  A[access.log] --> B["cut -d' ' -f1"] --> C[sort] --> D["uniq -c"] --> E["sort -rn"] --> F["head -5"]
```

<p class="caption">Each tool does one small job and passes its output to the next.</p>

### Permissions

```text
-rwxr-x--- 1 deploy www 1204 Dec 12 backup.sh
 │  │  │
 │  │  └ others: nothing
 │  └ group www: read and run
 └ owner deploy: read, write, run
```

As numbers, r = 4, w = 2, x = 1. So `chmod 750 backup.sh` gives 7 (rwx) to the owner, 5 (r-x) to the group and 0 to others. `chown deploy:www file` changes the owner and group. `sudo` runs one command as the admin user (root). Use it only when needed.

### Processes and services

```bash
ps aux | grep java      # find a process
top                     # live CPU and memory use (or htop)
kill 4312               # ask process 4312 to stop; kill -9 forces it
systemctl status nginx  # is the nginx service running?
journalctl -u nginx -n 50   # its last 50 log lines
df -h; free -h          # disk and memory left
```

### Worked example: the site is down

1. `systemctl status myapp` says it crashed.
2. `journalctl -u myapp -n 100` shows "No space left on device".
3. `df -h` confirms the disk is 100% full.
4. `du -sh /var/log/* | sort -h` shows a 9 GB log file.
5. Compress or delete the old log, restart the app, and set up log rotation so it cannot happen again.

### SSH

Log in to servers with a key, not a password. `ssh-keygen -t ed25519` makes a key pair. Put the public key on the server, keep the private key on your computer, then turn off password logins.

<details><summary>Check yourself: what does chmod 640 config.yml allow?</summary>

The owner can read and write (6 = 4 + 2), the group can read (4), and others get nothing (0).

</details>

### Common mistakes

- `chmod 777` to "fix" a permission error. It lets anyone change the file.
- `rm -rf` with a variable path that might be empty.
- Working as root all the time.

In one sentence: navigate, search and join small commands with pipes, read permissions as owner, group and others, and check services and logs before guessing.

## Key points

- Pipes join small commands into powerful ones
- Permissions: read 4, write 2, run 1, for owner, group and others
- systemctl and journalctl show services and their logs
- df and du find disk problems
- Use SSH keys and avoid working as root

## Explain it back

Explain what `chmod 640 config.yml` allows, for whom.

## Cards

Q: What does `chmod 750 file` give?
A: Owner read, write and run. Group read and run. Others nothing.

Q: How do you follow a log file live?
A: `tail -f file.log`

Q: What does the | symbol do?
A: Sends the output of one command as input to the next.

Q: How do you see the last 50 log lines of a systemd service?
A: `journalctl -u name -n 50`

Q: Why use SSH keys instead of passwords?
A: Keys cannot be guessed by bots, and you can turn password logins off.

Q: Which command shows free disk space?
A: `df -h`

## Quiz

### Which command finds every line containing "timeout" in all files under /var/log/app?
- [x] grep -rn "timeout" /var/log/app
- [ ] find /var/log/app "timeout"
- [ ] cat /var/log/app | timeout

### A script gives "Permission denied" when you run it. What is the safe fix?
- [ ] chmod 777 script.sh
- [x] chmod u+x script.sh
- [ ] Run it with sudo every time

## Practice

1. Find the 10 biggest files in your home folder.
   <details><summary>Solution</summary>`du -ah ~ 2>/dev/null | sort -rh | head -10`</details>

2. Count how many lines in a log contain ERROR.
   <details><summary>Solution</summary>`grep -c ERROR app.log`</details>
