# Student Course Registration Portal — Indian

## Technology
Java 17 + Spring Boot + React + MySQL

## Features
- Student profile management
- Course catalog and course search
- Course registration and withdrawal
- Credit-limit validation
- Duplicate-registration prevention
- Semester and department filtering
- Registration status tracking
- Student registration history
- Admin dashboard and reports

## Run the project

### 1. MySQL
Create the database using:
`database/schema.sql`

Then update:
`backend/src/main/resources/application.properties`

### 2. Java Backend
```bash
cd backend
mvn spring-boot:run
```

### 3. React Frontend
```bash
cd frontend
npm install
npm run dev
```

Backend: http://localhost:8080
Frontend: http://localhost:5173

The application header/brand is **Indian**.
