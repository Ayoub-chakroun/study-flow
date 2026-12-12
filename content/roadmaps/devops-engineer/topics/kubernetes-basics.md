---
id: kubernetes-basics
title: Kubernetes basics
lang: en
minutes: 25
tags: [kubernetes, containers, devops]
prereqs: [docker-basics]
---

## Learn

Docker runs containers on one machine. When you have many containers on many machines, someone must decide where each one runs, restart it when it dies and send traffic to healthy copies. Kubernetes (K8s) does that. You tell it what you want, and it keeps making reality match.

### The main objects

```mermaid
flowchart LR
  U[Traffic] --> I[Ingress]
  I --> S[Service: shop]
  S --> P1[Pod 1]
  S --> P2[Pod 2]
  S --> P3[Pod 3]
  D[Deployment: 3 replicas] -.manages.-> P1
  D -.-> P2
  D -.-> P3
```

| Object | What it is |
| --- | --- |
| Pod | One or more containers that run together. The smallest unit |
| Deployment | Keeps N copies of a pod running and rolls out new versions |
| Service | A stable name and address that spreads traffic over the pods |
| Ingress | Routes outside HTTP traffic to services |
| ConfigMap and Secret | Settings and passwords given to pods |
| Namespace | A folder that groups objects |

Pods come and go, and their addresses change. That is why you always talk to a Service, never to a pod.

### A deployment and a service

```yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: shop }
spec:
  replicas: 3
  selector: { matchLabels: { app: shop } }
  template:
    metadata: { labels: { app: shop } }
    spec:
      containers:
        - name: shop
          image: ghcr.io/you/shop:3f2a9c1
          ports: [{ containerPort: 8080 }]
          envFrom: [{ secretRef: { name: shop-secrets } }]
          readinessProbe: { httpGet: { path: /health, port: 8080 } }
          livenessProbe: { httpGet: { path: /health, port: 8080 } }
---
apiVersion: v1
kind: Service
metadata: { name: shop }
spec:
  selector: { app: shop }
  ports: [{ port: 80, targetPort: 8080 }]
```

The **readiness probe** says when a pod may receive traffic. The **liveness probe** says when a stuck pod should be restarted.

### Everyday commands

```bash
kubectl apply -f shop.yaml          # create or update
kubectl get pods                    # list pods and their status
kubectl logs deploy/shop            # logs from a pod of the deployment
kubectl describe pod shop-7d9...    # events, like why it will not start
kubectl scale deploy/shop --replicas=5
kubectl rollout undo deploy/shop    # back to the previous version
```

### Worked example: a rolling update

1. You change the image tag and run `kubectl apply`.
2. Kubernetes starts one new pod and waits until its readiness probe passes.
3. Then it stops one old pod, and repeats until all three are new.
4. Users see no downtime. If new pods never become ready, the rollout stops and `kubectl rollout undo` brings the old version back.

<details><summary>Check yourself: a new version returns errors for its first 20 seconds while it warms up. Which probe should stop traffic reaching it?</summary>

The readiness probe. It should fail until the app can really serve, so the Service sends that pod no traffic until then.

</details>

### Common mistakes

- No probes, so traffic reaches pods that are still starting.
- Using the `latest` tag, so you cannot tell which version runs.
- Starting with Kubernetes for a tiny app. One server with Docker Compose is often enough.

In one sentence: you declare deployments and services in YAML, and Kubernetes keeps the right number of healthy pods running and reachable.

## Key points

- Pods run containers; deployments keep N pods and roll out versions
- Services give pods a stable address
- Readiness decides traffic, liveness decides restarts
- kubectl apply, get, logs, describe, rollout undo
- Kubernetes keeps reality matching what you declared

## Explain it back

Explain how Kubernetes updates an app with three pods without downtime.

## Cards

Q: What is a pod?
A: The smallest unit in Kubernetes: one or more containers that run together.

Q: Why talk to a Service instead of a pod?
A: Pods are replaced and change address. A Service keeps one stable name.

Q: Readiness probe versus liveness probe?
A: Readiness decides if a pod gets traffic. Liveness decides if a pod is restarted.

Q: How do you go back to the previous version of a deployment?
A: kubectl rollout undo deploy/NAME

Q: Which command shows why a pod will not start?
A: kubectl describe pod NAME (see the events at the bottom)

## Quiz

### A pod crashes. What brings a new one?
- [ ] The Service
- [x] The Deployment, which keeps the number of replicas
- [ ] The Ingress

### New pods are still loading data, but they already get traffic and fail. What is missing?
- [x] A readiness probe
- [ ] A namespace
- [ ] A second Service

## Practice

1. Install kind, create a cluster, deploy nginx with 3 replicas and a Service, then delete one pod and watch it come back.
   <details><summary>Solution</summary>`kind create cluster`, `kubectl create deployment web --image=nginx --replicas=3`, `kubectl expose deployment web --port=80`, `kubectl delete pod <one of them>`, then `kubectl get pods -w` shows a new pod starting.</details>
