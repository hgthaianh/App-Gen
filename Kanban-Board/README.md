# Kanban Board App

A full-stack Kanban board application that allows users to create columns, add tasks, and seamlessly drag tasks between columns smoothly.

## Features
- Interactive Kanban Board
- Drag and drop tasks and sort them within or between columns
- Built with an elegant, modern, dark-mode glassmorphism design.

## Tech Stack
- **Backend**: Node.js, NestJS framework, TypeORM (MySQL)
- **Frontend**: React, Tailwind CSS

### Open Source Dependencies & Licenses
This project uses several open-source libraries. Below is the list of key dependencies with their corresponding licenses for OSS integration:

| Dependency | Purpose | License |
|---|---|---|
| [NestJS](https://nestjs.com/) | Backend Framework | MIT |
| [TypeORM](https://typeorm.io/) | ORM for MySQL | MIT |
| [React](https://reactjs.org/) | Frontend UI Library | MIT |
| [@hello-pangea/dnd](https://github.com/hello-pangea/dnd) | Drag and drop functionality | MIT |

## Setup Instructions

### Backend (NestJS Setup)
1. Navigate to `/backend`.
2. Ensure you have a running local MySQL instance (`root` with no password by default, change in `src/app.module.ts` if needed).
3. Run `npm install`
4. Run `npm run start` (or `npm run dev`)

### Frontend (React + Vite + Tailwind)
1. Navigate to `/frontend`.
2. Run `npm install`
3. Run `npm run dev`

## License
MIT License
