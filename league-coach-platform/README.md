# League Coach Platform

A full stack application for League of Legends coaches and students. Students upload or paste
youtube links to their ranked games, coaches leave timestamped notes directly on the vod, notes can
become homework items organized into a micro, ganks, and macro checklist, and students and coaches
can message each other.

## Project Structure

```
league-coach-platform/
  backend/     Express API, Knex migrations and seeds, Jest test suite
  frontend/    Vite and React client, Jest and React Testing Library test suite
```

## Backend

The backend uses Express, Knex, and bcryptjs and jsonwebtoken for authentication. Mock data is
generated with Faker.

By default the backend runs against an in memory Postgres compatible engine called pg-mem so the
project runs immediately without installing a database server. If you set a `DATABASE_URL`
environment variable pointing at a real Postgres instance, Knex will connect to that instead, and
data will persist between restarts.

### Setup

```
cd backend
npm install
cp .env.example .env
npm run migrate
npm run seed
npm run dev
```

The API runs on port 4000 by default. Every seeded user has the password `password123`.

### Tests

```
cd backend
npm test
```

## Frontend

The frontend is a Vite and React single page application. It follows the same naming conventions as
the reference project it was based on: components live in `src/Componets`, pages live in
`src/Pages`, and styles live in `src/Styles` with one stylesheet per page or component.

### Setup

```
cd frontend
npm install
npm run dev
```

The dev server runs on port 5173 and proxies `/api` requests to the backend on port 4000.

### Tests

```
cd frontend
npm test
```

## Accounts

After seeding, every user in the database has the password `password123`. Students are randomly
assigned to a coach, and homework, vods, and conversations are generated to match.
