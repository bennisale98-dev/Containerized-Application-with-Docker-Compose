# TaskFlow — Node.js + Redis with Docker Compose

A visit counter app built with Node.js, Express, and Redis.

## How to Run

```bash
docker compose up --build
```

Then open http://localhost:3000 — refresh to see the count go up.

To stop:

```bash
docker compose down
```

## Project Structure

```
taskflow/
├── app.js               # Express app that counts visits using Redis
├── package.json         # express and redis dependencies
├── Dockerfile           # builds the Node.js container
├── docker-compose.yml   # defines app + redis services
└── README.md
```
