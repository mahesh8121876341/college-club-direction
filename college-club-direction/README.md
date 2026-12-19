# College Club Direction

A starter full-stack college club and event management application.

## Stack
- Frontend: React + Vite
- Backend: Java 17, Spring Boot 3, Spring Data JPA
- Database: MySQL

## 1. Database setup
Install and start MySQL. Open `backend/src/main/resources/application.properties` and replace `YOUR_MYSQL_PASSWORD` with your MySQL root password. The application creates the `college_club_direction` database automatically if the MySQL user has permission.

## 2. Run the backend
Open a terminal in the `backend` folder and run:

```bash
mvn spring-boot:run
```

Backend URL: http://localhost:8080

## 3. Run the frontend
Open another terminal in the `frontend` folder and run:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally http://localhost:5173).

## API endpoints
- `GET /api/clubs` — list clubs
- `GET /api/clubs?search=technical` — search clubs
- `POST /api/clubs` — create a club
- `GET /api/clubs/{id}` — get one club
- `PUT /api/clubs/{id}` — update a club
- `POST /api/clubs/{id}/join` — increment club membership count
- `DELETE /api/clubs/{id}` — delete a club
- `GET /api/events` — list events
- `POST /api/events` — create an event
- `DELETE /api/events/{id}` — delete an event

## Example club JSON

```json
{
  "name": "Coding Club",
  "category": "Technical",
  "description": "A community for students interested in programming.",
  "coordinator": "Club Coordinator",
  "meetingDay": "Friday"
}
```

## Important
This is a learning/demo starter. The join endpoint currently increments a public member counter; it does not implement student accounts, password authentication, or duplicate-join prevention. Add authentication and role-based authorization before using it with real student data.
