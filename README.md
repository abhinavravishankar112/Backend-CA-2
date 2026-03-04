# Node.js Express Server Configuration

## Problem Statement

You are building the backend for the **"Nexus Service Hub"**. You need to create an Express server with three distinct endpoints that handle system status and service requests.

## Tasks

1.  **Initialize Express**: Create the `app` instance.
2.  **Root Route (`GET /`)**: 
    - Respond with status `200`.
    - Body: `"Nexus Service Hub is Operational"`.
3.  **Ping Route (`POST /services/v1/ping`)**: 
    - Respond with status `200`.
    - Body: `{ "status": "active" }`.
4.  **Upload Route (`POST /services/v1/upload`)**: 
    - Respond with status `201`.
    - Body: `{ "status": "payload accepted" }`.
5.  **Export**: Export the `app` instance (Do not use `app.listen()`).

## Test Cases and Marks 

| Test Case | Description 
| :--- | :--- |
| 1 | `GET /` returns status 200 
| 2 | `GET /` returns correct text 
| 3 | `POST /ping` returns status 200
| 4 | `POST /ping` returns correct JSON 
| 5 | `POST /upload` returns status 201 
| 6 | `POST /upload` returns correct JSON 
| 7 | `GET /` returns text content-type 
| 8 | `POST /ping` returns JSON content-type 
| 9 | `index.js` exports the app instance 
| 10 | Routes are method-specific (No GET on Upload) 

## How to Test

Run the following command in your terminal:
```bash
npm test
```

## Submission Guidelines
- Complete all TODOs in `index.js`.
- Do not modify the test folder.
- Ensure exact strings and status codes are used.
