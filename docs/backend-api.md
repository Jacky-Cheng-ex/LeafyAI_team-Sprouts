# Leafy backend API contract

The dashboard uses JSON REST endpoints under `/api/v1`. Set `VITE_API_BASE_URL` to enable backend mode. If it is empty, the UI keeps using its built-in demo data.

All timestamps use ISO 8601 UTC strings. EC values use `µS/cm`, durations use seconds unless a field name explicitly says otherwise, and successful write endpoints return the latest authoritative state.

## Schedule and device controls

### `GET /api/v1/schedule`

```json
{
  "manualMode": false,
  "recommendationApplied": false,
  "controls": {
    "fan": { "enabled": true, "duration": 30, "elapsedSeconds": 720, "remainingSeconds": 1080, "nextStartSeconds": 0 },
    "light": { "enabled": true, "duration": 720, "elapsedSeconds": 16920, "remainingSeconds": 26280, "nextStartSeconds": 0 },
    "water": { "enabled": true, "duration": 20, "elapsedSeconds": 360, "remainingSeconds": 840, "nextStartSeconds": 0 },
    "ph": { "enabled": false, "duration": 5, "elapsedSeconds": 0, "remainingSeconds": 0, "nextStartSeconds": 900 }
  },
  "updatedAt": "2026-08-15T12:42:00.000Z"
}
```

Device duration units follow the dashboard configuration: `fan`, `light`, and `water` use minutes; `ph` uses seconds.

### `PATCH /api/v1/devices/:device`

Supported device IDs: `fan`, `light`, `water`, `ph`.

```json
{ "enabled": true, "duration": 30 }
```

Either field may be omitted. Response: the same `ScheduleStateResponse` as `GET /api/v1/schedule`.

### Other schedule writes

| Method | Route | Body |
| --- | --- | --- |
| `PUT` | `/api/v1/schedule/manual-mode` | `{ "enabled": true }` |
| `POST` | `/api/v1/schedule/reset` | no body |
| `PUT` | `/api/v1/schedule/recommendation` | `{ "applied": true }` |

Each route returns the latest `ScheduleStateResponse`.

## EC dose controller

### `GET /api/v1/ec-dose`

```json
{
  "settings": {
    "targetEc": 3000,
    "movingAverage": 1,
    "doseOnTime": 30,
    "mixingGuard": 1,
    "maxCycles": 10
  },
  "live": {
    "movingAverageEc": 2742,
    "validSamples": 58,
    "totalSamples": 60,
    "nextStartAt": "2026-08-15T12:54:18.000Z",
    "lastEvent": {
      "type": "dose_completed",
      "occurredAt": "2026-08-15T12:18:00.000Z",
      "durationSeconds": 30
    },
    "mixingGuardRemainingSeconds": 42,
    "updatedAt": "2026-08-15T12:42:00.000Z"
  }
}
```

`lastEvent.type` is one of `dose_completed`, `dose_blocked`, `settings_updated`, or `none`. Nullable scheduling and event fields must be returned as `null`, not omitted.

### `PUT /api/v1/ec-dose/settings`

Send the complete settings object. Response: the same snapshot as `GET /api/v1/ec-dose`.

```json
{
  "targetEc": 3000,
  "movingAverage": 1,
  "doseOnTime": 30,
  "mixingGuard": 1,
  "maxCycles": 10
}
```

## Monitoring

### `GET /api/v1/monitoring/latest`

```json
{
  "healthScore": 84,
  "status": "attention",
  "temperatureC": 24.6,
  "humidityPercent": 68,
  "waterPh": 6.3,
  "nutrientEcMicrosiemens": 2700,
  "updatedAt": "2026-08-15T12:42:00.000Z"
}
```

`status` is `healthy` or `attention`. The dashboard polls this endpoint using `VITE_MONITORING_POLL_MS`.

### `GET /api/v1/monitoring/history?range=24H`

Supported ranges: `24H`, `7D`, `30D`.

```json
{
  "range": "24H",
  "points": [
    {
      "timestamp": "2026-08-15T12:40:00.000Z",
      "temperatureC": 24.6,
      "humidityPercent": 68,
      "waterPh": 6.3,
      "nutrientEcMicrosiemens": 2700,
      "fanOn": true,
      "lightOn": true
    }
  ]
}
```

Return points in ascending timestamp order. At least two points are recommended for chart rendering.

## Alert authorization

### `PUT /api/v1/alerts/ec/decision`

```json
{ "decision": "authorized" }
```

Supported decisions: `pending`, `authorized`, `rejected`. Success may return `204 No Content`.

## Errors and CORS

Use an appropriate non-2xx status and a JSON body such as:

```json
{ "code": "VALIDATION_ERROR", "message": "targetEc must be between 500 and 5000" }
```

Requests include browser credentials. When the API is served from a different origin, allow credentials, the exact dashboard origin, `Content-Type`, and the `GET`, `PATCH`, `PUT`, and `POST` methods through CORS.
