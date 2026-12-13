# PlaceTrack
A MERN app for students to track placement and internship applications, so deadlines and next steps don't get lost across emails.

## Features
- Add, edit and delete applications
- Status pipeline: Applied, Assessment, Interview, Offer, Rejected
- Filter by status with counts; search by company or role
- Validation in both the form and the API, with readable errors

## Technologies
MongoDB, Mongoose, Express 5, Node.js 22+, React 18, Vite

## Architecture
React (client) → REST API (Express) → Mongoose → MongoDB

    server/src  index.js (startup), app.js (middleware, errors), routes.js, model.js
    server/test API tests
    client/src  App.jsx (state), ApplicationForm.jsx, ApplicationList.jsx, api.js

| Method | Route | Purpose |
|---|---|---|
| GET | /api/applications | List |
| POST | /api/applications | Create |
| PATCH | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup and run
Requires Node.js 22+ and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env   # set MONGO_URI
    npm start

In a second terminal:

    cd client && npm install && npm run dev            # http://localhost:5173

Tests: `cd server && npm test` (validation and error handling; no database needed).

## Known limitations
- No authentication: everyone using the server sees the same data
- No pagination; search and filtering run in the browser
- Automated tests do not cover database reads and writes or the UI
- Intended for local use; CORS is open and there is no production build setup

## Screenshots
_Add screenshots here._

## AI development experience (Code0)
_Describe 3–5 tasks: what you asked, what you verified yourself, and the outcome._
