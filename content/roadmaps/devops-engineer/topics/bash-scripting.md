---
id: bash-scripting
title: Bash scripting
lang: en
minutes: 20
tags: [bash, scripting, automation, devops]
prereqs: [linux-shell]
---

## Learn

If you type the same commands twice, write a script. Scripts do not forget a step, and they show exactly what was done.

### A safe script skeleton

```bash
#!/usr/bin/env bash
set -euo pipefail   # stop on errors, unset variables and failed pipes

SRC="${1:?usage: backup.sh SOURCE_DIR}"   # first argument, or stop with a message
DEST="/backups/$(date +%F)"

mkdir -p "$DEST"
tar -czf "$DEST/files.tar.gz" -C "$SRC" .
echo "Backup written to $DEST"
```

| Part | Why |
| --- | --- |
| `set -e` | Stop at the first failed command |
| `set -u` | Stop if you use a variable that was never set |
| `set -o pipefail` | A pipe fails if any part fails, not only the last |
| `"$VAR"` in quotes | Paths with spaces stay one word |

```mermaid
flowchart TD
  A[Run the next command] --> B{Exit code 0?}
  B -- yes --> A
  B -- no --> C[set -e stops the script with that code]
  C --> D[cron or CI sees the failure]
```

<p class="caption">With set -euo pipefail, a failed step stops the script instead of carrying on silently.</p>

### Conditions, loops and functions

```bash
if [[ -f "$FILE" ]]; then echo "exists"; else echo "missing"; fi

for f in /var/log/app/*.log; do
  gzip "$f"
done

retry() {               # run a command up to 3 times
  for i in 1 2 3; do
    "$@" && return 0
    sleep $((i * 2))
  done
  return 1
}
retry curl -fsS https://example.com/health
```

### Exit codes

Every command returns a number. 0 means success, anything else means failure. `$?` holds the last one. Your scripts should return non-zero when they fail, so cron, CI and other scripts notice.

### Worked example: a nightly database backup

1. Dump the database: `pg_dump "$DB_URL" | gzip > "$DEST/db.sql.gz"`.
2. With `pipefail`, a failed `pg_dump` stops the script instead of saving an empty file.
3. Keep 7 days: `find /backups -maxdepth 1 -type d -mtime +7 -exec rm -rf {} +`.
4. Log the result: `echo "$(date -Is) backup ok" >> /var/log/backup.log`.
5. Schedule it at 2:30 every night with `crontab -e`:

```text
30 2 * * * /opt/scripts/backup.sh /srv/app >> /var/log/backup.log 2>&1
```

The cron fields are minute, hour, day of month, month and day of week.

### When to switch to Python

Move to Python when the script needs real data structures, parses JSON, or grows past about 100 lines. Bash is for gluing commands, not for logic.

<details><summary>Check yourself: pg_dump piped into gzip saved an empty backup last night, and the script still printed "done". What was missing?</summary>

`set -o pipefail`. Without it a pipe returns the exit code of its last command, gzip, which succeeded, so the failed `pg_dump` went unnoticed.

</details>

### Common mistakes

- Forgetting quotes, so a folder called "My Files" becomes two arguments.
- Scripts that print "done" even when a step failed.
- Secrets typed into the script. Read them from environment variables.

In one sentence: start every script with `set -euo pipefail`, quote your variables, return proper exit codes and schedule it with cron.

## Key points

- `set -euo pipefail` makes scripts stop on errors
- Quote variables: "$VAR"
- Exit code 0 means success
- Cron fields: minute, hour, day, month, weekday
- Switch to Python when logic grows

## Explain it back

Explain what `set -o pipefail` changes in `pg_dump db | gzip > backup.gz`.

## Cards

Q: What does `set -e` do?
A: Stops the script when a command fails.

Q: What exit code means success?
A: 0

Q: Why put variables in quotes?
A: So values with spaces stay one argument.

Q: What does the cron line `0 3 * * 1` mean?
A: Every Monday at 3:00.

Q: What does `${1:?message}` do?
A: Uses the first argument, or stops with the message if it is missing.

## Quiz

### Without pipefail, `pg_dump db | gzip > b.gz` fails in pg_dump. What happens?
- [x] The script continues, because gzip succeeded, and the backup is empty or broken
- [ ] The script always stops
- [ ] gzip shows the pg_dump error

### Which cron line runs every day at 2:30?
- [x] 30 2 * * *
- [ ] 2 30 * * *
- [ ] * * 2 30 *

## Practice

1. Write a script that takes a folder and prints how many files it has, failing with a message if the folder does not exist.
   <details><summary>Solution</summary>`#!/usr/bin/env bash`, `set -euo pipefail`, `DIR="${1:?usage: count.sh DIR}"`, `[[ -d "$DIR" ]] || { echo "not a folder: $DIR" >&2; exit 1; }`, `find "$DIR" -type f | wc -l`</details>
