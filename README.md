# Assignment 1 - Courses API (Node.js, no frameworks)

- **Full name:** Auyezkhan Alina
- **Group:** SE-2535
- **Last digit of student ID:** 6
- **Variant:** 6 - Courses (`/api/courses`), filter by `level`

A small JSON REST API written in pure Node.js (built-in modules only). Data is stored in `data/courses.json`.

## Install and run

Requires Node.js 22 or newer.

```bash
npm install     
npm start       
npm run dev    
```

## Course fields

| Field | Type / rule |Required|
|-------|-------------|--------|
| `title` | non-empty string |yes|
| `instructor` | non-empty string |no|
| `level` | `beginner`, `intermediate` or `advanced` |yes|
| `credits` | integer from 1 to 10 |no|

`id`, `createdAt` and `updatedAt` are set by the server; values sent by the client are ignored.

## Endpoints

| Method | Path | Description | curl example |
|--------|------|-------------|--------------|
| GET | `/` | API info | `curl http://localhost:3000/` |
| GET | `/api/courses` | List courses, optional `?level=` filter | `curl "http://localhost:3000/api/courses?level=beginner"` |
| GET | `/api/courses/:id` | Get one course | `curl http://localhost:3000/api/courses/<id>` |
| POST | `/api/courses` | Create a course (201 + `Location`) | `curl -X POST http://localhost:3000/api/courses -H "Content-Type: application/json" -d '{"title":"Networks","instructor":"A. Ivanov","level":"beginner","credits":4}'` |
| PUT | `/api/courses/:id` | Replace a course (all fields) | `curl -X PUT http://localhost:3000/api/courses/<id> -H "Content-Type: application/json" -d '{"title":"Networks 2","instructor":"A. Ivanov","level":"advanced","credits":5}'` |
| PATCH | `/api/courses/:id` | Update only the fields sent | `curl -X PATCH http://localhost:3000/api/courses/<id> -H "Content-Type: application/json" -d '{"credits":6}'` |
| DELETE | `/api/courses/:id` | Delete a course (204) | `curl -X DELETE http://localhost:3000/api/courses/<id>` |

Errors use one format: `{ "error": { "status": 400, "message": "Validation failed", "details": [ ... ] } }`.

## Project structure

```
src/
  server.js     creates the server, logger, top-level error handling
  router.js     matches method + path to a handler (404 / 405)
  handlers.js   one function per endpoint
  storage.js    readAll() / writeAll() with fs/promises
  validate.js   validation rules for a course
  utils.js      sendJson(), parseBody(), HttpError
  config.js     port, paths, student info
data/courses.json
postman/assignment1.postman_collection.json
```

## Postman

Import `postman/assignment1.postman_collection.json` (Collection v2.1). It has the 7 endpoints plus 4 error cases (invalid JSON, validation error, 404, 405). Run the requests in order: the POST request saves `courseId` for the following ones.

## AI usage statement

I used AI for the whole explanation of the assignment and to review my code.I wrote,tested and understand the final code myself.
