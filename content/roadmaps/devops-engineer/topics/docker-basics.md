---
id: docker-basics
title: Docker and containers
lang: en
minutes: 25
tags: [docker, containers, devops]
prereqs: []
---

## Learn

"It works on my machine" happens because machines differ: another Java version, a missing library, other settings. A **container** packs your app with everything it needs, so it runs the same on your laptop, in CI and on the server.

### Image and container

- An **image** is a read-only package: an operating system base, your code and its dependencies. You build it once.
- A **container** is a running copy of an image. You can start many from one image.

Unlike a virtual machine, a container shares the host's kernel, so it starts in a second and uses little memory.

```mermaid
flowchart LR
  D[Dockerfile] -->|docker build| I[Image shop:1.0]
  I -->|docker run| C1[Container 1]
  I -->|docker run| C2[Container 2]
  C2 --- V[(Volume for data)]
```

<p class="caption">One image can start many containers. Data that must survive goes in a volume, not in the container.</p>

### A Dockerfile, line by line

```dockerfile
# Stage 1: build
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY pom.xml .
RUN mvn -q dependency:go-offline           # dependencies, cached as a layer
COPY src ./src
RUN mvn -q package -DskipTests

# Stage 2: run, with only what is needed
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /src/target/*.jar app.jar
RUN useradd -r appuser
USER appuser
EXPOSE 8080
CMD ["java", "-jar", "app.jar"]
```

Each instruction makes a **layer**. Docker reuses layers that did not change. Copy the dependency file before the code, so changing one line of code does not download every library again. The **multi-stage** build keeps compilers out of the final image, so it is smaller and safer.

### Everyday commands

```bash
docker build -t shop:1.0 .
docker run -d -p 8080:8080 --name shop -e DB_URL=... shop:1.0
docker ps                 # running containers
docker logs -f shop       # follow its output
docker exec -it shop sh   # open a shell inside it
docker stop shop && docker rm shop
```

`-p 8080:8080` maps a port on your machine to a port in the container.

### Worked example: app and database with Compose

```yaml
# compose.yaml
services:
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: dev-only
    volumes:
      - dbdata:/var/lib/postgresql/data
  app:
    build: .
    ports: ["8080:8080"]
    environment:
      DB_URL: jdbc:postgresql://db:5432/postgres
    depends_on: [db]
volumes:
  dbdata:
```

1. `docker compose up -d` starts both.
2. The app reaches the database at the name `db`. Compose gives each service a name on a shared network.
3. The **volume** `dbdata` keeps the data when the container is removed. Without it, data dies with the container.
4. `docker compose down` stops everything. The volume stays.

<details><summary>Check yourself: you changed one line of Java code, and the build downloads every dependency again. Why?</summary>

A layer is rebuilt when anything it copies changes, and so is every layer after it. If the whole project is copied before the dependency step, any code change reruns it. Copy `pom.xml` first, download dependencies, then copy `src`.

</details>

### Common mistakes

- Putting secrets in the Dockerfile. They stay in the image layers. Pass them as environment variables at run time.
- Using `latest` tags. Pin versions, so builds do not change by surprise.
- Running as root inside the container.

In one sentence: an image packs the app and its needs, containers run it the same everywhere, and Compose starts several together.

## Key points

- Image = package you build; container = running copy
- Containers share the host kernel, so they are light
- Order Dockerfile steps so dependency layers are cached
- Multi-stage builds give small final images
- Volumes keep data; secrets go in environment variables

## Explain it back

Explain the difference between an image and a container, and why the database needs a volume.

## Cards

Q: Image or container: which one is running?
A: The container. The image is the package it starts from.

Q: Why copy the dependency file before the source code in a Dockerfile?
A: So the dependency layer is reused when only code changes, making builds fast.

Q: What does `-p 8080:80` mean?
A: Port 8080 on the host goes to port 80 in the container.

Q: What happens to data in a container without a volume when it is removed?
A: It is lost.

Q: What is a multi-stage build for?
A: Building with full tools, then copying only the result into a small runtime image.

Q: How does the app container reach the database in Compose?
A: By the service name, like db, on the network Compose creates.

## Quiz

### Where should the database password go?
- [ ] In the Dockerfile with ENV
- [x] In an environment variable or secret given when the container starts
- [ ] In the image name

### Why is a container lighter than a virtual machine?
- [x] It shares the host's kernel instead of running its own operating system
- [ ] It has no files
- [ ] It cannot use the network

## Practice

1. Write a Dockerfile for a small Python app (`app.py` and `requirements.txt`) that runs as a non-root user.
   <details><summary>Solution</summary>`FROM python:3.13-slim`, `WORKDIR /app`, `COPY requirements.txt .`, `RUN pip install --no-cache-dir -r requirements.txt`, `COPY . .`, `RUN useradd -r app`, `USER app`, `CMD ["python", "app.py"]`.</details>
