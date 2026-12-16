# CivicReport

A web app for reporting local civic problems (potholes, broken streetlights, garbage, water issues) and following them until they are resolved.

## Features

- Reports with a photo and map location
- Map with marker clustering and heatmap
- Upvotes, comments and duplicate warnings
- Real-time updates with Socket.io
- Admin dashboard, leaderboard and transparency page
- English and Urdu

## Tech stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS 4, Leaflet
- **Backend:** Node.js, Express 5, MongoDB (GridFS for photos), Socket.io

## Getting started

You need Node.js and MongoDB.

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

In `.env`, set your own long random `JWT_SECRET`, and set `CLIENT_URL=http://localhost:3000` for local development. Email settings are optional.

### Frontend

Create `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

Then:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000.

### Sample data (optional)

`npm run seed` in `backend` fills the database with demo data. **It deletes all existing users, reports and comments first**, and creates demo accounts with weak, public passwords. Never run it on a production database.

## Tests

Run `npm test` in `backend` or `frontend`.

## License

[MIT](LICENSE)
