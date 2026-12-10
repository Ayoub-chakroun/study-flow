---
id: devops
title: DevOps
lang: en
minutes: 25
tags: [devops, ci-cd, automation, tools]
---

## Learn

### What DevOps is

DevOps is a **culture** that makes the development team and the operations team work together. The goal is to put code into production faster, in an automated and repeatable way. The word joins *development* and *operations*.

It helps an organisation deliver applications faster, serve clients better and be more competitive.

### Why it is needed

Before DevOps the two teams worked in isolation. Testing and deployment came after the build and took more time than the build itself. Manual deployment caused human errors in production, the teams had different schedules, and business people wanted faster delivery. A Forrester study quoted in the course says only 17% of teams can deliver software fast enough.

### Old process versus DevOps

Take an app that must go live in two weeks, 80% coded, with servers still to be bought.

| Old process | DevOps |
| --- | --- |
| Operations fill in heavy paperwork alone | Dev and Ops prepare the servers together |
| Estimates for failover, disaster recovery and storage are poor, with no input from developers | Estimates are precise because developers give input |
| Operations do not know how development is going and make their own monitoring plan | Operations follow the progress and plan monitoring with developers, using APM tools |
| The load test blocks the app and the release is late | The load test only slows the app a little, developers fix the bottlenecks and the release is on time |

### Benefits

1. **Predictability:** much lower failure rate of new releases.
2. **Reproducibility:** everything is versioned, so an earlier version can be restored.
3. **Maintainability:** easy recovery if a release crashes.
4. **Time to market:** up to 50% shorter thanks to streamlined delivery.
5. **Better quality:** infrastructure issues are taken into account.
6. **Reduced risk:** security is part of the delivery life cycle.
7. **Resilience:** the system is more stable, secure and auditable.
8. **Cost effectiveness.**
9. **Smaller pieces:** a big code base is split into small manageable parts.

When to adopt it: large distributed applications such as e-commerce sites or apps on a cloud platform. When not to: critical applications such as banking or food and other sensitive-data sites, which need strict access control on production and a detailed change management policy.

### The DevOps life cycle

Five continuous steps:

1. **Development:** the work is cut into small cycles.
2. **Test:** tools find and fix bugs in the new code.
3. **Integration:** new features are merged into the existing code and tested. Continuous development needs continuous integration and testing.
4. **Deployment:** done continuously, without disturbing a high-traffic site.
5. **Monitoring:** operations handle wrong behaviour and bugs found in production.

### DevOps versus Agile

| Agile | DevOps |
| --- | --- |
| Removes barriers between developers and management | Concerns the deployment and operations teams |
| Bridges the gap between client requirements and the development team | Bridges the gap between the development team and the operations team |
| Focuses on functional and non-functional readiness | Focuses on operational and business readiness |
| Works in short sprints (under a month) | Aims at consolidated deadlines with major releases |
| Team members have similar skills | Skills are split between development and operations, with constant communication |

DevOps stresses delivering software in the most reliable and safe way, not necessarily the fastest.

### The six principles

1. Customer-centred action.
2. End-to-end responsibility until the product reaches end of life.
3. Continuous improvement to minimise waste.
4. **Automate everything**, not only software but the whole infrastructure.
5. Work as one team, with full collaboration.
6. Monitor and test everything.

### The DevOps engineer

A DevOps engineer works with developers, system operators and other production staff to administer code releases. They need technical skills to talk with the dev, test and ops teams, and should know the basics of programming languages. They sometimes write scripts to connect code elements such as libraries or SDKs.

Skills:

- troubleshooting on platforms and applications;
- managing projects with open, standards-based platforms;
- traceability, and collaboration to improve quality and reduce cost;
- designing and judging automation scripts;
- solving critical system problems with cloud security services;
- problem solving and fast learning.

 The course quotes an average junior salary of 78,696 USD per year in the USA. Certifications exist from Amazon Web Services, Red Hat, Microsoft and the DevOps Institute.

### Automation tools (six categories)

| Category | Tool in the course | What it does |
| --- | --- | --- |
| Infrastructure automation | Amazon Web Services (AWS) | Cloud, scales on demand, no upfront hardware cost |
| Configuration management | Chef | Change one place and every server follows |
| Deployment automation | Jenkins | Continuous integration and testing, finds problems quickly after a build |
| Performance management | AppDynamics ("Application dynamique" in the French slide) | Real-time performance monitoring |
| Log management | Splunk | Aggregates, stores and analyses all logs in one place |
| Monitoring | Nagios | Alerts people when infrastructure or services fail |

### The future

Organisations move their needs from years to weeks and months. Integrating DevOps fully may take 5 to 10 years. The course quotes a Linux hiring survey: 25% of job seekers are DevOps experts.

## Learn (beginner)

### The kitchen and the waiters

Imagine a restaurant. The cooks (developers) prepare the food. The waiters (operations) bring it to the table. If cooks and waiters never talk, the food arrives cold, in the wrong order, and each blames the other.

DevOps puts them in one team. The cooks know how the food will be served. The waiters know how long it takes to cook. They use machines to carry the plates quickly and the same way every time. That is **automation**.

### The loop

Software goes round in a loop that never stops: develop, test, integrate, deploy, monitor, and then back to develop with what monitoring taught you.

### DevOps and Agile are friends

Agile is about the client and the developers agreeing on what to build in short sprints. DevOps is about the developers and operations getting it to users safely. Agile feeds DevOps with small releases.

### Why tools

- AWS: rent servers in the cloud.
- Chef: configure many servers at once.
- Jenkins: test and build automatically after every change.
- AppDynamics: watch performance live.
- Splunk: read all logs in one place.
- Nagios: ring the alarm when something breaks.

### Check yourself

Name the five steps of the DevOps life cycle.

<details><summary>Answer</summary>

Development, test, integration, deployment, monitoring.

</details>

### In one sentence

DevOps joins developers and operations in one automated loop so software reaches users faster, safer and in a repeatable way.

## Key points

- DevOps = Development + Operations: a culture of collaboration and automation.
- Life cycle: develop, test, integrate, deploy, monitor.
- Agile fills the gap client to developers. DevOps fills the gap developers to operations.
- Six principles, the key one: automate everything.
- Tools: AWS, Chef, Jenkins, AppDynamics, Splunk, Nagios.
- Not recommended for critical apps such as banking.

## Cards

Q: What does DevOps mean?
A: Development plus Operations: a culture that makes both teams collaborate to deploy code faster in an automated, repeatable way.

Q: Name the five steps of the DevOps life cycle.
A: Development, test, integration, deployment, monitoring.

Q: Agile versus DevOps in one line?
A: Agile bridges client and developers. DevOps bridges developers and operations.

Q: What is the role of Jenkins?
A: Deployment automation: continuous integration and testing.

Q: What is the role of Splunk?
A: Log management: aggregate, store and analyse all logs in one place.

Q: What is the role of Nagios?
A: Monitoring: alert people when infrastructure or services go down.

Q: What is the role of Chef?
A: Configuration management: change one place and all servers follow.

Q: What does AWS provide in the course?
A: Infrastructure automation in the cloud, scaling on demand with no upfront hardware cost.

Q: What does an APM tool such as AppDynamics give?
A: Real-time performance monitoring that helps developers debug.

Q: When should DevOps not be adopted?
A: For critical applications such as banking that need strict access control and detailed change management.

Q: Name two DevOps principles.
A: Automate everything, and end-to-end responsibility (also customer-centred action, continuous improvement, one team, monitor and test everything).

Q: How long can full DevOps integration take?
A: About 5 to 10 years, according to the course.

## Quiz

### Which tool aggregates and analyses logs?
- [ ] Jenkins
- [x] Splunk
- [ ] Chef
> Splunk is log management.

### What does a good DevOps collaboration give?
- [ ] More cost
- [x] Better quality and lower cost
- [ ] No tests
> Collaboration improves quality and reduces cost.

### The DevOps life cycle ends each loop with...
- [ ] Specification
- [x] Monitoring
- [ ] Printing
> Monitoring feeds the next development cycle.

### Which gap does DevOps close?
- [ ] Client to developers
- [x] Developers to operations
- [ ] Teacher to students
> That is the main difference with Agile.

## Practice

1. Match each problem to a tool: (a) change a setting on 10,000 servers, (b) find why the app failed using millions of log lines, (c) build and test automatically after each commit, (d) alert the team when a server is down.
   <details><summary>Solution</summary>

   (a) Chef, configuration management. (b) Splunk, log management. (c) Jenkins, deployment automation and continuous integration. (d) Nagios, monitoring.

   </details>

2. Give three reasons why manual deployment is a problem.
   <details><summary>Solution</summary>

   Human errors reach production, deployment is slow and cannot be repeated exactly, and development and operations schedules are not synchronised so releases are late. Automation makes the process fast, repeatable and versioned.

   </details>
