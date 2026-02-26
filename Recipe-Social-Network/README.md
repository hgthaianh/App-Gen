# Recipe Social Network

A full-stack social networking platform where users can share recipes, like, and comment on other users' posts. Built with **NestJS**, **TypeORM**, **PostgreSQL**, **React**, and **Material UI**.

## Features

- **User Authentication** – Register and login with JWT-based authentication
- **Recipe Sharing** – Create, edit, and delete recipes with ingredients and instructions
- **Likes** – Like and unlike recipes
- **Comments** – Comment on recipes and manage your comments
- **User Profiles** – View user profiles and their shared recipes
- **Dark Theme** – Premium dark UI with glassmorphism effects

## Tech Stack

| Layer    | Technology                  |
| -------- | --------------------------- |
| Backend  | Node.js, NestJS, TypeORM    |
| Database | PostgreSQL                  |
| Frontend | React, Material UI (MUI)    |
| Auth     | JWT (JSON Web Tokens)       |

## Getting Started

### Prerequisites

- Node.js 18+
- Docker (for PostgreSQL)

### Installation

1. **Start the database:**
   ```bash
   docker compose up -d
   ```

2. **Install and start the backend:**
   ```bash
   cd backend
   npm install
   npm run start:dev
   ```
   Backend runs on `http://localhost:3000`

3. **Install and start the frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`

## API Endpoints

| Method | Endpoint                      | Description         | Auth Required |
| ------ | ----------------------------- | ------------------- | ------------- |
| POST   | `/auth/register`              | Register a new user | No            |
| POST   | `/auth/login`                 | Login               | No            |
| GET    | `/users/me`                   | Current user        | Yes           |
| GET    | `/users/:id`                  | Get user by ID      | No            |
| GET    | `/recipes`                    | List all recipes    | No            |
| GET    | `/recipes/:id`                | Get recipe details  | No            |
| POST   | `/recipes`                    | Create a recipe     | Yes           |
| PUT    | `/recipes/:id`                | Update a recipe     | Yes           |
| DELETE | `/recipes/:id`                | Delete a recipe     | Yes           |
| POST   | `/recipes/:id/likes`          | Like a recipe       | Yes           |
| DELETE | `/recipes/:id/likes`          | Unlike a recipe     | Yes           |
| GET    | `/recipes/:id/comments`       | List comments       | No            |
| POST   | `/recipes/:id/comments`       | Add a comment       | Yes           |
| DELETE | `/comments/:id`               | Delete a comment    | Yes           |

## License

This project is licensed under the **GNU General Public License v3.0** (GPL-3.0).

See the [GNU GPL v3 License](https://www.gnu.org/licenses/gpl-3.0.en.html) for details.

## Compliance

The following open-source components are used in this project:

| Component    | License | Usage                           |
| ------------ | ------- | ------------------------------- |
| NestJS       | MIT     | Backend framework               |
| TypeORM      | MIT     | Object-Relational Mapping (ORM) |
| Material UI  | MIT     | Frontend UI component library   |
| React        | MIT     | Frontend library                |
| PostgreSQL   | PostgreSQL License | Relational database   |
| Axios        | MIT     | HTTP client                     |
| bcrypt       | MIT     | Password hashing                |
| Passport     | MIT     | Authentication middleware       |
