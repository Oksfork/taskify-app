# Taskify

Taskify is a self-hosted board for running work on your own server.
People belong to projects, tasks belong to one project, and a task
can be assigned to one or more members. The board groups that work
by status, in the spirit of Trello.

The application is open source. You run it with Docker on any
machine that can host containers. There is no hosted account and
no external service required beyond the server itself.

## What you can do

- Sign in with email and password. The session guards the board.
- See the projects where you are a member.
- Create a project and add participants by email.
- Open a project. The board view for that project is still a
  placeholder.
- View the signed-in profile and sign out from the sidebar.
- Create people and projects through the API.
- Add a person to a project, remove them, and add them again.
  The membership row stays. Leaving sets `deleted_at`. Joining
  again clears it.
- Create tasks on a project and rank them with `position`.
  A higher number is more important.
- Move a task across the built-in statuses: To Do, In Progress,
  Done, and Cancelled.
- Assign a project member to a task, and unassign them.
- Keep a history of creates, updates, status changes, assignments,
  and deactivations.

An email identifies one person, including after the account is
deactivated. Recovery uses the same account. It does not create
a second user.

The seed account is `admin@example.com`. After login the board
opens `/projects`.

## Stack

| Piece | Role |
| --- | --- |
| Next.js | The board. |
| Fastify | The API. It owns the rules. |
| PostgreSQL 16 | The data. |
| Docker Compose | Runs the three services on one server. |

![Taskify database](docs/db/db_diagram.svg)

The diagram source is [`docs/db/db_diagram.svg`](docs/db/db_diagram.svg).
How the services connect is described in
[`docs/architecture.md`](docs/architecture.md). The order in which
the API modules are built is in
[`docs/backend-roadmap.md`](docs/backend-roadmap.md).

## Run it on a server

Install Docker and the Compose plugin. From a clone of this
repository:

```bash
cp .env.example .env
```

Fill `.env` with a database user, password, and database name.
`API_PORT` and `FRONTEND_PORT` are the host ports. Inside Compose
the API reaches PostgreSQL by the service name `db`, so
`DATABASE_URL` uses that host:

```text
DATABASE_URL=postgresql://<user>:<password>@db:5432/<database>
```

Also set `JWT_SECRET`, `JWT_EXPIRES_IN`, `AUTH_SECRET`, and
`API_INTERNAL_URL`. The frontend uses `API_INTERNAL_URL` to reach
the API on the Compose network.

Start the stack:

```bash
docker compose up --build -d
```

Apply the schema and the seed catalogs from the API container
after Postgres is accepting connections:

```bash
docker compose exec api pnpm migrate
```

The board listens on `FRONTEND_PORT`. The API listens on
`API_PORT`. Database files stay in the `postgres-data` volume.
Removing the containers does not remove that volume.

`pnpm migrate` records each SQL file in `schema_migrations`.
A file that already ran is not applied again. New tables and
catalog rows go in a new numbered file under
`backend/db/scripts`, named `NNN_name.sql`.

## Develop

The development stack mounts the source and reloads on change.
It uses its own database volume, `postgres-data-dev`.

```bash
docker compose -f compose.dev.yml up --build
```

From the host, point `DATABASE_URL` at `localhost` and the
published database port. The Compose file overrides that URL
for the API container so it still uses the host `db`.

Run migrations inside the API container:

```bash
docker compose -f compose.dev.yml exec api pnpm migrate
```

## Repository

```text
.
├── backend/          Fastify API, SQL migrations, repositories
├── frontend/         Next.js board
├── docs/             Architecture, roadmap, database diagram
├── compose.yml       Server deploy
├── compose.dev.yml   Local development
└── .env.example
```

## Status

Login, the project list, project creation, and the profile page
are in the board. The project board itself is not built yet.
The API already covers users, projects, memberships, statuses,
tasks, assignments, and the board read.

## License

License to be determined.
