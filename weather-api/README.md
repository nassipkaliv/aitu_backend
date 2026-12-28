# Weather API Application

Assignment 3, Web Technologies 2 (Backend).

A small weather application built with Node.js and Express 5. The server serves the frontend from `public/`, exposes a JSON API over a local in-memory dataset of sample weather observations, and uses middleware for request logging, validation and error handling. No external weather service is used.

## Requirements

- Node.js 18 or newer (tested on Node.js 24)
- npm

## Installation

```bash
cd weather-api
npm install
```

## Running

```bash
npm start
```

Then open http://localhost:3000.

- `npm run dev` starts the server with nodemon, which restarts it on every file change.
- The port defaults to 3000 and can be changed with the `PORT` environment variable, for example `PORT=4000 npm start`.

The dataset lives in memory, so observations added with `POST /api/weather` are lost when the server restarts.

## Sample data

| City | Country code | Latitude | Longitude |
|---|---|---|---|
| Astana | KZ | 51.1694 | 71.4491 |
| Bangkok | TH | 13.7563 | 100.5018 |
| Phuket | TH | 7.8804 | 98.3923 |

The coordinates are real. The weather values (temperature, description, humidity, wind speed) are fictional sample data. The interface labels them as sample data, and every weather response contains `"source": "sample"`.

## API endpoints

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/api/weather?city={name}` | Latest observation for a city. The city name is matched case-insensitively. | 200 |
| GET | `/api/cities/{city}` | City name, country code and coordinates. | 200 |
| POST | `/api/weather` | Appends a new observation for an existing city and returns it. | 201 |

### POST /api/weather body

Send `Content-Type: application/json`.

```json
{"city":"Astana","temperatureC":-8,"description":"Cloudy","humidity":70,"windSpeedMps":4.5}
```

| Field | Rule |
|---|---|
| `city` | Non-empty string; must be a supported city |
| `description` | Non-empty string |
| `temperatureC` | Finite number |
| `humidity` | Number from 0 to 100 |
| `windSpeedMps` | Number, 0 or greater |

All invalid fields are reported at once in `details`. The server sets `observedAt` itself and ignores unknown fields.

### Errors

Every error response is JSON with an `error` field.

| Status | When | Response body |
|---|---|---|
| 400 | `city` query parameter is missing or empty | `{"error":"city is required"}` |
| 400 | `city` is repeated (`?city=A&city=B`) | `{"error":"city must be a single value"}` |
| 400 | POST body is not a JSON object | `{"error":"Request body must be a JSON object"}` |
| 400 | POST fields are invalid | `{"error":"Validation failed","details":["..."]}` |
| 400 | Malformed JSON | `{"error":"Malformed JSON in request body"}` |
| 404 | Unknown city in `/api/weather` (GET or POST) | `{"error":"City not found"}` |
| 404 | Unknown city in `/api/cities/{city}` | `{"error":"City is not supported"}` |
| 404 | Unknown route | `{"error":"Route not found"}` |
| 500 | Unexpected server error | `{"error":"Internal server error"}` |

## Example requests

Latest observation (200):

```bash
curl -i "http://localhost:3000/api/weather?city=Astana"
```

```json
{"city":"Astana","countryCode":"KZ","coordinates":{"latitude":51.1694,"longitude":71.4491},"temperatureC":-14,"description":"Light snow","humidity":83,"windSpeedMps":5.6,"observedAt":"2026-12-28T09:00:00.000Z","source":"sample"}
```

Missing city (400):

```bash
curl -i "http://localhost:3000/api/weather"
```

```json
{"error":"city is required"}
```

Unknown city (404):

```bash
curl -i "http://localhost:3000/api/weather?city=Unknown"
```

```json
{"error":"City not found"}
```

City information (200):

```bash
curl -i "http://localhost:3000/api/cities/Astana"
```

```json
{"name":"Astana","countryCode":"KZ","coordinates":{"latitude":51.1694,"longitude":71.4491}}
```

New observation (201):

```bash
curl -i -X POST -H "Content-Type: application/json" \
  -d '{"city":"Astana","temperatureC":-8,"description":"Cloudy","humidity":70,"windSpeedMps":4.5}' \
  http://localhost:3000/api/weather
```

```json
{"city":"Astana","countryCode":"KZ","coordinates":{"latitude":51.1694,"longitude":71.4491},"temperatureC":-8,"description":"Cloudy","humidity":70,"windSpeedMps":4.5,"observedAt":"<time of the request>","source":"sample"}
```

A following `GET /api/weather?city=Astana` returns this new observation.

Invalid fields (400):

```bash
curl -i -X POST -H "Content-Type: application/json" \
  -d '{"city":"Astana","temperatureC":"cold","description":"","humidity":150,"windSpeedMps":-1}' \
  http://localhost:3000/api/weather
```

```json
{"error":"Validation failed","details":["description must be a non-empty string","temperatureC must be a finite number","humidity must be a number from 0 to 100","windSpeedMps must be a non-negative number"]}
```

Unknown route (404):

```bash
curl -i "http://localhost:3000/api/unknown"
```

```json
{"error":"Route not found"}
```

## Project structure

```
weather-api/
├── server.js                 Entry point: middleware order and server start
├── routes/
│   └── apiRoutes.js          API routes grouped with express.Router(), mounted at /api
├── middleware/
│   ├── logger.js             Application-level request logging
│   ├── validation.js         Route-level validation for the city query and the POST body
│   ├── notFound.js           JSON 404 for unmatched routes
│   └── errorHandler.js       Final four-argument error handler (400 / 4xx / 500)
├── data/
│   └── weatherData.js        Sample dataset and data functions (lookup, latest, append)
├── public/
│   ├── index.html            Interface: city input, search button, result, error message
│   ├── style.css             Responsive styles
│   └── script.js             Sends requests to the Express API and renders responses
├── postman/
│   └── weather-api.postman_collection.json   API tests
├── screenshots/              Postman Runner results (evidence of API tests)
├── package.json
├── package-lock.json
└── README.md
```

Middleware order in `server.js`:

1. `requestLogger` logs every request with its status code and duration.
2. `express.json()` parses JSON request bodies.
3. `express.static('public')` serves the frontend.
4. `/api` router: `validateCityQuery` and `validateObservation` run before their route handlers.
5. `notFound` returns 404 when no route matched.
6. `errorHandler` handles malformed JSON (400) and unexpected errors (500).

## Testing

`postman/weather-api.postman_collection.json` contains the eight required API tests plus four extra cases, each with automated assertions.

1. Start the server with `npm start`.
2. In Postman, choose Import and select the collection file.
3. Open the collection and click Run. Keep the default order, because test 7 checks the observation created by test 5.

The collection uses the `baseUrl` variable, which defaults to `http://localhost:3000`.

### Test results

The collection was run in the Postman Collection Runner: 12 requests, 28 tests passed, 0 failed, 0 errors.

| Screenshot | Shows |
|---|---|
| [postman-run-1.png](screenshots/postman-run-1.png) | Run summary and tests 01–04 |
| [postman-run-2.png](screenshots/postman-run-2.png) | Tests 05–09 (POST 201, validation 400, GET after POST) |
| [postman-run-3.png](screenshots/postman-run-3.png) | Tests 08–12 (route not found and extra cases) |

![Postman run summary](screenshots/postman-run-1.png)
