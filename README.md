Course API – NestJS Internship Mini-Challenge

This is a simple REST API built with NestJS for managing courses.  
Data is stored in memory (no database required).


Features

GET /courses – Returns a list of all courses.
GET /courses/:id– Returns a single course by ID (404 if not found).
POST /courses – Creates a new course with validation (400 if missing required fields).
PUT /courses/:id – Updates an existing course (optional fields).
DELETE /courses/:id – Deletes a course by ID.
DTO validation using `class-validator`.
Proper HTTP status codes: 200, 201, 400, 404.
Clean module/controller/service structure.
Unit tests for service methods.



 Setup

1. Clone the repository:

bash
git clone 
cd course-api
npm install
npm run start:dev
