# IoT Monitoring Dashboard

Built with **React instead of Angular**, as requested by email. It uses Vite, TypeScript, TanStack Query and React Router.

## Running

Requires Node 26 (`nvm use`) and the backend running on `http://localhost:8080` (see the [root README](../README.md)).

```bash
npm install
npm run dev      # http://localhost:5173
npm test
```

The Vite dev server forwards `/api/*` to the backend, so no CORS setup is needed.

## Structure

```
src/
  api/          HTTP layer: fetch wrapper and ApiError
  queries/      state layer: TanStack Query hooks
  pages/        route components: load data and choose the loading, error, empty or content view
  components/   presentational components
```

## Decisions

- **TanStack Query for server state.**
  - Responses are cached.
  - `/alerts` polls every 5 seconds, and polling pauses in background tabs.
  - A failed POST is not retried automatically, so the same reading is never saved twice.
- **Real endpoints instead of mocks.** I did the backend part too, so I added the missing `GET /sensors` and `GET /alerts` there. HTTP is mocked only in the unit tests.
- **Validation.** The form checks the same rules as the backend: the value is required and must be a number, and the timestamp is required. The backend still rejects invalid input with 400.
- **Error messages have three levels:**
  - what failed;
  - why it failed: the backend's message for 4xx, a generic text for 5xx and network errors;
  - collapsible technical details for bug reports.
- **Sensor names** on the detail page and the alerts page come from the cached sensor list, so no extra request is needed.
- **Styling** is plain CSS, attached to semantic attributes such as `[role='alert']` and `[aria-invalid]`.
- **Tests** cover the HTTP layer and the reading form. I checked them by breaking the code on purpose and confirming that they fail.

## Backend API assumptions

- **Endpoints used:**
  - `GET /sensors`
  - `POST /sensor-readings`
  - `GET /alerts`, which returns the latest 50 alerts, newest first.
- **Timestamps** are `LocalDateTime` values without a time zone. The browser's local time is sent and shown as is.
- **Alerts are not created from readings.** They come from other systems through Kafka (the `sensor-alerts` topic). To see `/alerts` update live, take a sensor id from `curl localhost:8080/sensors` and send an alert:

  ```bash
  echo '{"sensorId":"<sensor id>","message":"Door open","timestamp":"2026-12-01T17:00:00"}' \
    | docker exec -i kafka kafka-console-producer --bootstrap-server localhost:9092 --topic sensor-alerts
  ```

- **Why there are no automatic alerts.** The task mentions alerts for out-of-range readings but defines no ranges, and the right range depends on the location: 8 °C is an alarm in cold storage but normal on a sales floor.
- **How automatic alerts could work.**
  1. Configure a range per sensor type.
  2. `SensorReadingService` raises an alert when a saved value falls outside its range.
  3. The form refreshes the alerts query after a successful save.

  With this in place, submitting 12 °C for the cold-storage thermometer would put an alert on the alerts page at once.

## Scaling to high-frequency data

- **Push instead of polling.** Server-Sent Events or WebSockets, fed from the `alerts` Kafka topic.
- **Load only what is new.** Fetch new items with `?since=` or a cursor, paginate, and virtualize long lists.
- **Send less data to the browser.** Aggregate or downsample on the backend, and store readings in a time-series database.
- **Smoother rendering.** Throttle UI updates.

## With more time

- Mock Service Worker instead of a mocked `fetch`.
- An end-to-end test with Playwright.
- Runtime validation of API responses, for example with zod.
