# Day 1: Setup and UI foundation

## Built
- Vite/React client with Tailwind v4 theme colors, React Router, responsive navigation and a placeholder dashboard.
- Express server with MongoDB Atlas connection, health route, central error handling and tests.

## Files changed
- Client: `client/` package files, `index.html`, `vite.config.js` and `src/`.
- Server: `server/` package files, `.env.example`, `src/` and `tests/`.
- `server/.env` is local and ignored by Git.

## API route
- `GET /api/health` returns `200` when MongoDB is connected, otherwise `503`.

## Run and test
```powershell
cd client
npm install
npm run dev
```

In another terminal:
```powershell
cd server
npm install
npm run dev
npm test
```

## Known bugs and limitations
- No confirmed bugs. The dashboard is a placeholder. Login, communities, chat and polls are not built yet.

## Day 1 checklist
- [x] React client with Tailwind and React Router
- [x] Express server and folder structure
- [x] MongoDB connection, health route and error handler
- [x] Basic layout and placeholder dashboard
- [x] Backend tests

## What's next
Day 2: main dashboard UI with mock data.