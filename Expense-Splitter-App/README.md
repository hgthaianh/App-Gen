# Expense Splitter App

A full-stack application for splitting expenses among groups, calculating balances, and determining who owes whom using a greedy settlement algorithm. Built with FastAPI, SQLAlchemy, PostgreSQL, React, and Tailwind CSS.

## Getting Started

### Prerequisites
- Python 3.9+
- Node.js 18+
- PostgreSQL server running locally or accessible via network.

### Backend Setup (FastAPI)
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
   *(Note: ensure you have `fastapi`, `uvicorn`, `sqlalchemy`, `psycopg2-binary`, etc. installed)*
4. Set your `DATABASE_URL` in a `.env` file or export it. By default, it uses `postgresql://postgres:postgres@localhost/expense_splitter`.
5. Start the backend server:
   ```bash
   uvicorn main:app --reload
   ```

### Frontend Setup (React + Vite)
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install Node dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Open Source Dependencies

This project relies on the following incredible Open Source libraries:

| Dependency | Purpose | License |
| --- | --- | --- |
| **FastAPI** | Backend Framework | MIT |
| **SQLAlchemy** | ORM for Python | MIT |
| **psycopg2** | PostgreSQL adapter | LGPL v3 |
| **Pydantic** | Data Validation | MIT |
| **Uvicorn** | ASGI server | BSD-3-Clause |
| **React** | User Interface library | MIT |
| **Vite** | Frontend Tooling | MIT |
| **Tailwind CSS** | Utility-first CSS framework | MIT |
| **React Router** | Declarative routing for React | MIT |
| **Lucide React** | Beautifully crafted icons | ISC |

## Project License

This project is licensed under the **MIT License**. See the `LICENSE` file for details.
