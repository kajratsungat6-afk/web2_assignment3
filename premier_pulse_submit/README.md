# Premier Pulse

A web application about the **English Premier League**: clubs, players, fixtures and statistics. Repository for *Web Technologies 2 (Back End)*.

- **Assignment 1** - plain Node.js server (`http`, `fs`, `path`).
- **Assignment 2** - rewritten with Express: middleware, routes and controllers, contact form saved to JSON.
- **Assignment 3** - PostgreSQL database, CRUD JSON API, external API, Postman collection.

Repository: https://github.com/kajratsungat6-afk/web2_assignment3.git

## Team

| Full name | Group | Contribution |
|-----------|-------|--------------|
| Kairat Sungat | IT-2511 | database schema, ER diagram, `db/`, external API, Postman collection, README, CRUD API, validation, status codes |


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


## Website routes (Assignment 2)

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/`, `/about` | Home, About |
| GET / POST | `/contact` | Contact form (400 on invalid data, saved to `data/messages.json`) |
| GET | `/search?q=...` | Shows query parameter `q` (400 if missing) |
| GET | `/item/:id` | Shows route parameter `id` |
| any | unknown routes | HTML 404 page |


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


