# VoltNest Backend

Backend API foundation for **VoltNest — Beyond Ordinary Living**.

## Current status

Initial Node.js/Express API foundation. No physical devices are connected yet; device control will use simulations during early development.

## Included

- Express API server
- Health endpoint: `GET /api/v1/health`
- Device API: `GET /api/v1/devices`, `POST /api/v1/devices`, `GET /api/v1/devices/:id`
- Device records are currently stored in memory for development and reset when the server restarts; PostgreSQL persistence is a future step.
- Helmet security headers
- Configurable CORS allowlist
- API rate limiting
- JSON request-size limit
- Environment-based configuration
- Automated health endpoint test

## Requirements

- Node.js 20 or newer
- npm

## Run locally

1. Clone this repository.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Run `npm run dev`.
5. Open `http://localhost:3000/api/v1/health`.

## Test

Run `npm test`.

## Render deployment

- Build command: `npm install`
- Start command: `npm start`
- Set environment variables in the Render dashboard.
- Never commit real credentials or your local `.env` file.

## Planned modules

1. Accounts and authentication
2. Homes and rooms
3. Persistent device registration and status (PostgreSQL)
4. Command processing and simulated devices
5. Voice-command interface
6. ESP32 / ESP8266 integration

## Design principles

- **Local-first:** basic home control should remain available locally without cloud connectivity.
- **Privacy-first:** collect only necessary data; optional anonymous analytics are disabled by default.
- **Safety:** use simulated devices for software testing. Any mains-powered installation must be handled by a qualified electrician.

## Team

VoltNest has three equal co-founders: Shreyash Patil, Aditya Shinde, and Prajwal Marthe.
