# Wassel — Modernized Starter (React 18 + Router v6 + Tailwind + Redux Toolkit + Express)

This is a modernized skeleton for the **Wassel** application designed for easy setup and production-ready defaults.
It includes:
- React 18 app (client) with React Router v6, Redux Toolkit, Tailwind CSS.
- Express server (server) configured with helmet, cors, compression, morgan, dotenv, and error handling.
- Docker and docker-compose files for local development.
- GitHub Actions workflow for lint & tests.
- `.env.example` showing required environment variables.

## Quick start (recommended)

### 1) Clone & unzip
```bash
# if you downloaded the zip, extract and enter the folder
cd wassel_modern
```

### 2) Start with Docker (recommended)
Make sure Docker and docker-compose are installed.
```bash
docker-compose up --build
```
- Client will be available at http://localhost:3000
- Server API at http://localhost:4000

### 3) Or run locally without Docker
Open two terminals.

**Server**
```bash
cd server
npm install
npm run dev
```

**Client**
```bash
cd client
npm install
npm run dev
```

## Project layout
- `/client` — React app (Wassel UI)
- `/server` — Express API server
- `docker-compose.yml` — compose to run both services
- `.env.example` — environment variables example

## Branding
The brand name **Wassel** is used throughout the app UI and scripts. Use the Figma design as a reference to refine components.

---
If you want, I can also: run automated migrations of your current repo into this new layout, or further customize components to match your Figma screens.
