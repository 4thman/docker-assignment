# TaskDock

A lightweight Node.js and Express task app, containerised with Docker, run with Docker Compose and published to Docker Hub.

**Docker Hub repository:** https://hub.docker.com/r/4thman/taskdock

**Docker Hub image:** [`4thman/taskdock:v2`](https://hub.docker.com/r/4thman/taskdock)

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
docker run -d -p 3000:3000 --name taskdock 4thman/taskdock:v2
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
    image: david-taskdock:v2
    container_name: taskdock
    ports:
      - "3000:3000"
    volumes:
      - taskdock_data:/app/data
    networks:
      - taskdock_net
    restart: unless-stopped

volumes:
  taskdock_data:

networks:
  taskdock_net:
    driver: bridge
```

| Setting | Meaning |
|---|---|
| `build` / `image` | Build from the Dockerfile and tag the image |
| `ports` | Maps port 3000 on the computer to port 3000 in the container |
| `volumes` | Named volume that keeps tasks when the container is recreated |
| `networks` | Custom bridge network for the app |
| `restart: unless-stopped` | Restarts the container unless you stopped it |

## Volume and network

Tasks are saved to `/app/data/tasks.json` on the `taskdock_data` volume. Compose prefixes the folder name, giving `ts-ass_taskdock_data` and `ts-ass_taskdock_net`.

```bash
docker volume ls
docker network ls
```

`docker compose down` keeps the volume. `docker compose down -v` deletes it and the saved tasks.

## API

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Add a task |
| PATCH | `/api/tasks/:id` | Mark done or not done |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/info` | Host, Node version and uptime |
| GET | `/health` | Health check |

## Publishing to Docker Hub

Create a public repository named `taskdock` on Docker Hub, then:

```bash
docker login
docker tag david-taskdock:v2 4thman/taskdock:v2
docker push 4thman/taskdock:v2
```

## Screenshots

These were taken with version 1, before the volume and custom network were added.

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
Version 1 used the default `ts-ass_default` network and no volume.

![Volumes and networks](screenshots/docker_11.png)

### Docker 12: Clean up with Compose down
![Clean up with Compose down](screenshots/docker_12.png)

## Author
David Cletus