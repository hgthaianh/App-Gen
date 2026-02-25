# E-Commerce Inventory Tracker

A full-stack application for managing e-commerce inventory with real-time stock tracking and visual analytics.

## Features
- Complete CRUD operations for products
- Real-time stock alerts and low-stock indicators
- Interactive inventory visualization dashboard
- Responsive modern UI design

## Tech Stack & Licenses

This project uses the following major open-source software dependencies:

- **Frontend:**
  - [React](https://reactjs.org/) - MIT License
  - [Chart.js](https://www.chartjs.org/) - MIT License
  - [Tailwind CSS](https://tailwindcss.com/) - MIT License
- **Backend:**
  - [Node.js](https://nodejs.org/) - MIT License
  - [Express](https://expressjs.com/) - MIT License
  - [Sequelize](https://sequelize.org/) - MIT License
  - [PostgreSQL](https://www.postgresql.org/) - PostgreSQL License

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL

### Backend Setup
1. Navigate to the `backend` directory: `cd backend`
2. Install dependencies: `npm install`
3. Configure the database in `backend/.env` with your PostgreSQL credentials:
   ```env
   PORT=5000
   DB_NAME=inventory_db
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_DIALECT=postgres
   ```
4. Start the backend development server: `npm run dev`

### Frontend Setup
1. Navigate to the `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the frontend development server: `npm run dev`

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
