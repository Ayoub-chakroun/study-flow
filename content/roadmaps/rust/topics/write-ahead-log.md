---
id: write-ahead-log
title: Write-ahead logs, surviving a crash
lang: en
minutes: 30
tags: [rust, storage, durability, wal]
prereqs: [rust-enums-errors]
---

## Learn

Your storage engine says "saved", then the power goes out. When it restarts, that write must still be there, and the files must not be half-written garbage. A **write-ahead log** (WAL) gives you both. Every change is first appended to a log file and forced to disk, and only then is it applied and confirmed.

### The one rule

Never tell the caller a write succeeded until its log record is on disk. A crash can then happen at any instant. Either the record reached the disk and recovery replays it, or it did not and nobody was told it was saved.

```mermaid
flowchart LR
  W["put(key, value)"] --> L["append record to log"]
  L --> F["fsync the log"]
  F --> M["update the in-memory index"]
  M --> OK["return Ok"]
```

<p class="caption">The order is the whole idea. Swap any two boxes and a crash can lose a confirmed write.</p>

### Why write is not enough

`write` only hands bytes to the operating system's page cache. They reach the disk later, maybe seconds later. `sync_data()` in Rust (fdatasync) blocks until they are really stored. Without it, a crash loses writes you already confirmed.

### A record you can check

A crash can cut the last record in half, a **torn write**. So each record carries its length and a checksum. On recovery, a record that is too short or fails its checksum marks the end of the good log.

```rust
let mut rec = Vec::new();
rec.extend_from_slice(&(key.len() as u32).to_le_bytes());
rec.extend_from_slice(&(val.len() as u32).to_le_bytes());
rec.extend_from_slice(key);
rec.extend_from_slice(val);
log.write_all(&crc32fast::hash(&rec).to_le_bytes())?;
log.write_all(&rec)?;
log.sync_data()?; // durable only after this returns
```

Notice that the checksum covers the lengths too. A flipped bit in a length would otherwise make recovery read garbage as a key.

<details><summary>Check yourself: recovery finds a bad checksum in the middle of the log, with good records after it. Is that a torn write?</summary>
No. A torn write can only be at the end, because appends happen in order. A bad record in the middle means real corruption, so stop and report it instead of quietly dropping data.
</details>

### Recovery, step by step

1. Open the log and read records from the start.
2. For each record, read the checksum and the two lengths, then the key and value.
3. If the file ends early or the checksum fails on the last record, cut the file there.
4. Otherwise apply the record to the in-memory index and continue.
5. When the log ends, the index matches every confirmed write.

### Keeping the log short

The log grows forever, and replaying it gets slow. A **checkpoint** writes the current data to a new file, then lets you start a fresh log.

Do it in a crash-safe order: write the new file under a temporary name, fsync it, rename it into place, then fsync the directory. A rename is atomic, so a crash leaves either the old file or the new one.

### Speed: group commit

An fsync costs about a millisecond on an SSD, so one per write caps you near a thousand writes a second. **Group commit** collects the writes that arrive while one fsync runs and covers them all with the next one. Each caller still waits for its own record to be durable.

### Proving it: the kill test

Tests that never crash prove nothing about crashes. Run the engine as a child process, write numbered keys, and record each one it confirms. Kill it with SIGKILL at a random moment, restart it, and check that every confirmed key is there. Repeat a few hundred times.

### Common mistakes

- Confirming a write before sync_data returns.
- Trusting the last record without checking its length and checksum.
- Using write instead of write_all, which may write only part of the buffer.
- Renaming a checkpoint without fsyncing the file first and the directory after.

In one sentence: append the change to a checksummed log, force it to disk, and only then confirm it, so recovery can replay everything that was promised.

## Key points

- Log first, fsync, then apply and confirm
- write only reaches the OS cache; sync_data reaches the disk
- Length and checksum on every record detect torn writes
- A torn write can only be at the end of the log
- Checkpoints use write, fsync, rename and directory fsync
- Group commit shares one fsync between many writes
- Only a kill test shows your recovery really works

## Explain it back

Explain why a crash at any point can never lose a write your engine confirmed, and what recovery does with a half-written last record.

## Cards

Q: What is the one rule of a write-ahead log?
A: Confirm a write only after its log record is forced to disk.

Q: What does sync_data do that write does not?
A: It waits until the bytes are really on the disk, not just in the OS cache.

Q: What is a torn write?
A: A record that was only partly written when the crash happened.

Q: Why does each record carry a checksum?
A: So recovery can tell a complete record from a torn or corrupted one.

Q: How do you replace a file in a crash-safe way?
A: Write a temp file, fsync it, rename it over the old one, then fsync the directory.

Q: What is group commit?
A: Covering many waiting writes with a single fsync.

## Quiz

### Your engine updates the index, returns Ok, then appends to the log. What can a crash do?
- [x] Lose a write the caller was told was saved
- [ ] Nothing, the index is in memory
- [ ] Corrupt the checksum

### Recovery hits a record whose checksum fails, and it is the last one in the file. What should it do?
- [ ] Stop and refuse to start
- [x] Treat it as a torn write, cut it off and continue
- [ ] Apply it anyway

## Practice

1. Write `recover(path) -> io::Result<HashMap<Vec<u8>, Vec<u8>>>` that replays a log in the format above and truncates a torn last record.
   <details><summary>Solution</summary>Read the whole file into a buffer and keep a position. Loop: if fewer than 12 bytes remain, stop. Read crc, klen and vlen. If the full record does not fit, stop. Compute the checksum over the lengths, key and value; on a mismatch, stop. Otherwise insert and move on. After the loop, call `set_len(pos)` on the file to cut the tail.</details>
2. Write the kill test: a parent that starts the engine, sends numbered puts, kills it at a random time, restarts it and checks every confirmed key.
   <details><summary>Solution</summary>Use `std::process::Command` to spawn the engine and talk to it over stdin and stdout. Keep a list of keys it answered "ok" for. Call `child.kill()` after a random delay, start a new child, ask for every key in the list and fail on the first missing one. Loop a few hundred times.</details>
