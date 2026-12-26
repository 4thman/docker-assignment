# TaskDock

A lightweight Node.js and Express task app, containerised with Docker, run with Docker Compose and published to Docker Hub.

**Docker Hub image:** [`4thman/taskdock:v1`](https://hub.docker.com/r/4thman/taskdock)
**Docker Hub repo:** https://hub.docker.com/r/4thman/taskdock
## Features
- Add, complete and delete tasks, with a progress bar
- Shows the host (container ID), Node version and uptime
- Health check endpoint at `/health`
- Runs as a non-root user inside the container

## Project structure

```
ts-ass/
├── public/
│   ├── app.js              # Front-end logic
│   ├── index.html          # Page layout
│   └── style.css           # Design
├── screenshots/            # Images used in this README
├── .dockerignore           # Files left out of the image
├── .gitignore              # Files left out of Git
├── docker-compose.yaml     # How to build and run the container
├── Dockerfile              # How to build the image
├── package-lock.json       # Exact dependency versions
├── package.json            # Project details and dependencies
├── README.md
└── server.js               # Express server and API
```

## Prerequisites
- Docker Desktop (includes Docker Compose)

## Quick start from Docker Hub

```bash
docker run -d -p 3000:3000 --name taskdock 4thman/taskdock:v1
```

Open http://localhost:3000

## Run with Docker Compose

```bash
docker compose up -d --build   # build and start
docker compose ps              # check status
docker compose logs -f         # view logs
docker compose down            # stop and remove
```

### The compose file

```yaml
services:
  taskdock:
    build: .
    image: david-taskdock:v1
    container_name: taskdock
    ports:
      - "3000:3000"
    restart: unless-stopped
```

| Setting | Meaning |
|---|---|
| `services` | The containers that make up the application |
| `taskdock` | Name of this service |
| `build: .` | Build from the Dockerfile in the current folder |
| `image` | Name and tag given to the built image |
| `container_name` | Name of the running container |
| `ports` | Maps port 3000 on the computer to port 3000 in the container |
| `restart: unless-stopped` | Restarts the container after a crash or Docker restart, unless you stopped it |

## API

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Add a task |
| PATCH | `/api/tasks/:id` | Mark done or not done |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/info` | Host, Node version and uptime |
| GET | `/health` | Health check |

> Tasks are stored in memory, so they reset when the container restarts.

## Publishing to Docker Hub

Created a public repository named `taskdock` on Docker Hub, then:

```bash
docker login
docker tag david-taskdock:v1 4thman/taskdock:v1
docker push 4thman/taskdock:v1
```

## Screenshots

### Docker 1: Build and start with Compose
![Build and start with Compose](screenshots/docker_1.png)

### Docker 2: Local images
![Local images](screenshots/docker_2.png)

### Docker 3: App in the browser
![App in the browser](screenshots/docker_3.png)

### Docker 4: Create the Docker Hub repository
![Create the Docker Hub repository](screenshots/docker_4.png)

### Docker 5: Repository created
![Repository created](screenshots/docker_5.png)

### Docker 6: Log in, tag and push
![Log in, tag and push](screenshots/docker_6.png)

### Docker 7: Image on Docker Hub
![Image on Docker Hub](screenshots/docker_7.png)

### Docker 8: Healthy container
![Healthy container](screenshots/docker_8.png)

### Docker 9: Compose file
![Compose file](screenshots/docker_9.png)

### Docker 10: Project files
![Project files](screenshots/docker_10.png)

### Docker 11: Volumes and networks
Compose created the `ts-ass_default` network. TaskDock uses no volume; the one listed belongs to another project.

![Volumes and networks](screenshots/docker_11.png)

### Docker 12: Clean up with Compose down
![Clean up with Compose down](screenshots/docker_12.png)

## Author
David Cletus