# Premier Pulse

A web application about the **English Premier League**: clubs, players, fixtures and statistics. Repository for *Web Technologies 2 (Back End)*.

- **Assignment 1** - plain Node.js server (`http`, `fs`, `path`).
- **Assignment 2** - rewritten with Express: middleware, routes and controllers, contact form saved to JSON.
- **Assignment 3** - PostgreSQL database, CRUD JSON API, external API, Postman collection.

Repository: https://github.com/YOUR-USERNAME/premier-pulse

## Team

| Full name | Group | Contribution |
|-----------|-------|--------------|
| Student One | IT-0000 | e.g. database schema, ER diagram, `db/` |
| Student Two | IT-0000 | e.g. CRUD API, validation, status codes |
| Student Three | IT-0000 | e.g. external API, Postman collection, README |

## Database setup

1. Install **PostgreSQL** (https://www.postgresql.org/download/) and remember the password of the `postgres` user.
2. Create the database. In pgAdmin (Query Tool) or `psql`:
   ```sql
   CREATE DATABASE premier_pulse;
   ```
3. Create the `.env` file from the example and put your password into `DATABASE_URL`:
   ```bash
   cp .env.example .env              # Windows cmd: copy .env.example .env
   ```
   ```
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/premier_pulse
   ```
4. Install packages and start the server:
   ```bash
   npm install
   npm start
   ```
   On start the server creates the tables (`CREATE TABLE IF NOT EXISTS`, the same SQL as in `db/schema.sql`) and, if the database is empty, inserts a few sample clubs and players. Open http://localhost:3000.

`.env` is private and is not submitted or committed; only `.env.example` with placeholder values is.

## Table structure

![ER diagram](docs/er-diagram.png)

**clubs**: `id` (PK), `name` (unique), `city`, `stadium`, `founded_year`

**players**: `id` (PK), `name`, `position` (GK, DF, MF or FW), `shirt_number` (1-99), `nationality`, `club_id` (FK to `clubs.id`)

One club has many players (1 : N). The full SQL is in `db/schema.sql`, sample data in `db/seed.sql`.

## API routes

All answers are JSON. Errors have the form `{ "error": "..." }`.

| Method | Route | Description | Status codes |
|--------|-------|-------------|--------------|
| GET | `/api/players` | All players sorted by id, with the club name (JOIN) | 200, 500 |
| GET | `/api/players/:id` | One player | 200, 400 invalid id, 404, 500 |
| POST | `/api/players` | Create a player (JSON body) | 201, 400, 500 |
| PUT | `/api/players/:id` | Update a player (JSON body, all fields) | 200, 400, 404, 500 |
| DELETE | `/api/players/:id` | Delete a player | 200, 400, 404, 500 |
| GET | `/api/clubs` | All clubs | 200, 500 |
| GET | `/api/info` | Project name, description, version, team | 200 |
| GET | `/api/external` | Teams from an external public API | 200, 502 if the external API fails |
| any | other `/api/...` | `{ "error": "API route not found" }` | 404 |

Example body for `POST` and `PUT`:

```json
{ "name": "Declan Rice", "position": "MF", "shirt_number": 41, "nationality": "England", "club_id": 1 }
```

Validation (400): all five fields are required; `position` is one of `GK`, `DF`, `MF`, `FW`; `shirt_number` is an integer from 1 to 99; `club_id` must be an existing club; `id` in the URL must be a positive integer; a broken JSON body is also 400. All SQL uses parameterized queries (`$1`, `$2`, ...).

## External API

`GET /api/external` requests **TheSportsDB** (https://www.thesportsdb.com, free test key) for the teams of the English Premier League and returns only the useful fields: name, stadium, founded year and country. If the service is unavailable or answers with unexpected data, the route returns `502` with `{ "error": "External API is unavailable" }`.

## Website routes (Assignment 2)

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/`, `/about` | Home, About |
| GET / POST | `/contact` | Contact form (400 on invalid data, saved to `data/messages.json`) |
| GET | `/search?q=...` | Shows query parameter `q` (400 if missing) |
| GET | `/item/:id` | Shows route parameter `id` |
| any | unknown routes | HTML 404 page |

## Testing with Postman

Import `postman_collection.json` (20 requests, 41 checks): every endpoint, and the error cases (invalid id, missing fields, not found, broken JSON, unknown API route). Start the server and run the whole collection (Runner); the order matters because the POST request saves the new id for PUT and DELETE.

## Project structure

```
premier-pulse/
├── controllers/       playerController, clubController, apiController, ...
├── routes/            apiRoutes.js, pageRoutes.js, contactRoutes.js, searchRoutes.js
├── middleware/        logger.js
├── db/                index.js (pool + auto table creation), schema.sql, seed.sql
├── docs/              er-diagram.png
├── public/, views/    static files and HTML pages
├── utils/             renderView.js
├── data/messages.json contact form messages
├── .env.example
├── postman_collection.json
├── app.js
├── package.json
└── README.md
```

## Use of AI tools

AI assistant (Claude) was used for brainstorming the topic and generating the first draft of the code, the SQL schema, the ER diagram and the Postman collection. The team reviewed, tested and adapted the code, and every member can explain and modify it at the defense.
