# docker-node

A simple Express.js application containerized with Docker.

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the app:
   ```bash
   npm start
   ```

## Build and run with Docker

```bash
docker build -t docker-node .
docker run -p 3000:3000 docker-node
```

## Run with Docker Compose

```bash
docker compose up --build
```

Then visit `http://localhost:3000`.

## Environment variables

- `PORT` — port number the app listens on
- `MESSAGE` — custom response message
