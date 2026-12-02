# Fullstack Monitoring — Interview Exercise

## Solution

### Quick start

Prerequisites: Java 21, Docker, and Node 26 (pinned in `frontend/.nvmrc`).

```bash
cd backend
docker compose up -d
./mvnw spring-boot:run -Dspring-boot.run.profiles=demo
```

In a second terminal:

```bash
cd frontend
nvm use
npm install
npm run dev
```

Open http://localhost:5173. The `demo` profile seeds sample sensors and alerts.

If port 5432 is already in use, run PostgreSQL on another port and pass
`-Dspring-boot.run.arguments=--spring.datasource.url=jdbc:postgresql://localhost:<port>/monitoring`.

### Backend notes

- **Tasks:** 0–9 are done.
  - Task 10 is the second of the two selectable tasks and was intentionally skipped, so `Task10Tests` fail by design.
  - `./mvnw test -Dtest='!Task10Tests'` runs the other 38 tests, and they are all green.
- **Bugs found in the provided code, now fixed:**
  - **Kafka messages were lost.** The listeners could not convert JSON messages and dropped them, and the producer used `StringSerializer` for an object payload. Both directions now use JSON. No test covered Kafka, because Task 6 mocks `KafkaTemplate`.
  - **Responses were invalid JSON.** The controllers returned JPA entities, so after Task 2 `POST /sensor-readings` answered 200 with truncated, invalid JSON, even though the reading was saved. Responses are DTOs now.
  - **Repository ID types did not match.** The repositories used `String`, while the entity IDs are `Long`.
  - **Missing fields caused a 500.** `POST /sensor-readings` returned a 500 that exposed the raw SQL error. It now returns 400.
- **Added beyond `TASKS.md`, because the frontend needs them:**
  - `GET /sensors`.
  - `GET /alerts`, which returns the latest 50 alerts.
  - A `DemoDataLoader` that runs only in the `demo` profile.
- **Build:** Testcontainers raised to 1.21.4, because 1.21.3 does not detect Docker 29.

### Frontend

Built in **React** instead of Angular, as requested by email. Tasks 1–5 and the bonus task 6 are done. See [`frontend/README.md`](frontend/README.md).

### Use of AI

This solution was developed with the help of Claude (Anthropic's AI assistant), used as a pair programmer for discussing options, writing code and reviewing. I reviewed every change and made the design decisions.

---

## Original instructions

This repository contains two independent parts of the exercise. Each has its
own task list — start there:

- **Backend (Spring Boot / Java):** [`backend/TASKS.md`](backend/TASKS.md)
- **Frontend (Angular):** [`frontend/TASK.md`](frontend/TASK.md)

Read the task file for the part you're working on first; it explains the
setup steps, requirements, and how your work will be verified (e.g. which
test classes to run).
