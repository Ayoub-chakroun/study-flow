---
id: monitoring-observability
title: Logs, metrics and alerts
lang: en
minutes: 20
tags: [monitoring, logs, metrics, devops, backend]
prereqs: []
---

## Learn

On your laptop you see errors in the terminal. In production, the app runs on a server you rarely look at, for thousands of people. You need it to tell you what is happening. That is **observability**, and it has three parts.

| Part | Answers | Example |
| --- | --- | --- |
| Logs | What happened in this one request? | `order 900 failed: card declined` |
| Metrics | How is the whole system doing? | 2% of requests failed in the last 5 minutes |
| Traces | Where did this slow request spend its time? | 40 ms in the API, 900 ms in the payment call |

```mermaid
flowchart LR
  App[Your app] -->|log lines| L[Logs: one request]
  App -->|numbers over time| M[Metrics: the whole system]
  App -->|timed steps| T[Traces: one slow request]
  M --> H{Are users hurt?}
  H -- yes --> P[Alert a person]
```

<p class="caption">Metrics decide when to alert. Logs and traces then explain what went wrong.</p>

### Structured logs

Write logs as key and value pairs (often JSON), not free sentences. Then you can search them.

```json
{"time": "2026-12-12T20:31:05Z", "level": "error", "request_id": "a1b2", "user_id": 42, "msg": "payment failed", "reason": "card_declined"}
```

Give each request an id at the start and put it in every log line. Then one search shows the whole story of one request, across services.

Never log passwords, tokens or full card numbers.

### The four golden signals

Google's SRE book suggests watching four numbers for any service:

1. **Latency**: how long requests take. Watch the slow ones (p95, p99), not only the average.
2. **Traffic**: how many requests per second.
3. **Errors**: the share of requests that fail.
4. **Saturation**: how full the machine is (CPU, memory, connections).

Prometheus collects metrics like these and Grafana draws them as dashboards.

### Worked example: what p95 means

1. You record 100 request times and sort them.
2. The 95th one is 800 ms. That is the p95: 95% of requests were faster.
3. The average is 120 ms, because most requests are fast.
4. So 1 user in 20 waits almost a second, and the average hides it.

### Alerts: wake people only for real problems

A good alert is about something users feel, like "more than 5% errors for 10 minutes", not "CPU above 70%". Too many alerts and people start ignoring all of them.

Add a **health check** endpoint (`GET /health`) that returns 200 when the app and its database work. Load balancers and Kubernetes use it to stop sending traffic to a broken copy.

### After an incident

Write a short report: what happened, how users were affected, the cause, and what you will change. Blame the system, not a person, so people stay honest.


<details><summary>Check yourself: average latency is 150 ms, yet some users say checkout is slow. Which number do you look at?</summary>

The p95 or p99 latency for checkout. The average hides the slow tail, where 1 user in 20 (or 1 in 100) may wait seconds.

</details>

### Common mistakes

- Logging free sentences, so you cannot search or count them.
- Alerting on CPU or memory instead of what users feel, like errors and slow requests.
- Watching only the average latency.
- Logging passwords, tokens or personal data.

In one sentence: logs tell you about one request, metrics about the whole system, and alerts should fire only when users are hurt.

## Key points

- Logs, metrics and traces answer different questions
- Structured logs with a request id make one request easy to follow
- Watch latency, traffic, errors and saturation
- p95 shows the slow requests that an average hides
- Alert on user pain, and add a /health endpoint

## Explain it back

Explain why an average response time of 120 ms can still mean some users have a bad experience.

## Cards

Q: What are the four golden signals?
A: Latency, traffic, errors and saturation.

Q: What does p95 latency mean?
A: 95% of requests were faster than this time.

Q: Why put a request id in every log line?
A: To find every line of one request quickly, even across services.

Q: What should a good alert be based on?
A: Something users feel, like a high error rate, not a busy CPU.

Q: Name two things you must never write in logs.
A: Passwords and tokens (also full card numbers).

## Quiz

### Which question do metrics answer best?
- [ ] Why did order 900 fail?
- [x] What share of requests failed in the last hour?
- [ ] Which line of code threw the error?

### Which alert is the most useful?
- [ ] CPU above 60%
- [x] More than 5% of requests failing for 10 minutes
- [ ] Any log line with the word "warning"

## Practice

1. Add a /health endpoint to any small API you have. It should check the database with a simple query and return 503 if that fails.
   <details><summary>Solution</summary>Run `SELECT 1` inside a try block. Return 200 and `{"status":"ok"}` on success, 503 and `{"status":"db_down"}` on failure. Keep it fast and do not require a login.</details>
