Task Manager App by DevDex aka Devansh Singh 

Overview of the projectt

A simple full-stack Task Manager application that allows users to create, view, update, and delete tasks.

## Tech Stack(technologies used in creatimg this project)

- Frontend: React (Vite)
- Backend: Node.js + Express
- Storage: In-memory (array)

## Features

 - Add new tasks
 - View all tasks
 - Mark tasks as completed
 - Delete tasks

## Setup Instructions

### Backend

cd backend
npm install
node index.js

### Frontend

cd frontend/task-manager-frontend
npm install
npm run dev

## API Endpoints

* GET /tasks
* POST /tasks
* PATCH /tasks/:id
* DELETE /tasks/:id

## Notes

* Data is stored in memory 
(resets on server restart)

* Focused on functionality and clean structure
