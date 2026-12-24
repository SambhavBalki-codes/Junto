# Day 1 — Setup and UI foundation

## Built
- Vite/React client with Tailwind v4 theme colors, React Router, responsive navigation, and a placeholder dashboard.
- Express server with MongoDB Atlas connection setup, a health route, central error handling, and DB-independent tests.

## Files changed
- Client: `client/package.json`, `client/package-lock.json`, `client/index.html`, `client/vite.config.js`, and `client/src/` app, styles, layout, navigation, dashboard, and scaffold folders.
- Server: `server/package.json`, `server/package-lock.json`, `server/.env.example`, `server/src/` app, DB config, health route/controller, error handler, and requested scaffold folders; `server/tests/` health, error-handler, and missing-URI tests.
- A local `server/.env` is ignored by Git; no secret values are documented here.

## API route
- `GET /api/health` — returns `200` with `database.connected: true` when MongoDB is connected; otherwise returns `503` with `database.connected: false`.

## Run and test
```powershell
Set-Location client
npm install
npm run dev
npm run build
```

In another terminal:
```powershell
Set-Location server
npm install
# Set MONGODB_URI in server/.env to your Atlas connection string.
npm run dev
npm test
```

Check `http://localhost:5000/api/health`. Without a valid Atlas connection, the server logs a configuration/connection message and health reports disconnected.

## Known bugs and limitations
- No confirmed bugs. The dashboard is a placeholder; authentication, communities, chat, and polls are not implemented.
- MongoDB health stays disconnected until a valid Atlas URI and network access are configured.

## Day 1 checklist
- [x] Vite + React, Tailwind v4, and React Router
- [x] Express server and requested `src/` folder structure
- [x] MongoDB connection configuration, environment examples, health route, and central error handler
- [x] Palette, responsive layout, navigation, and placeholder dashboard
- [x] Health, error-handler, and missing-URI tests

## What's next
Start the user and community foundation: models, validated server routes, and the first client flows.
