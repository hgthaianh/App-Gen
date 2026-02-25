# Markdown Note-taking App

A full-stack, responsive web application for creating, editing, and live-previewing markdown notes. Built with modern web technologies including FastAPI, React, and Tailwind CSS.

## Features
- **Create Notes**: Start a new markdown note quickly.
- **Live Preview**: See your markdown rendered in real-time as you type, supporting headings, lists, code blocks, and more.
- **Edit & Update**: Modify existing notes effortlessly.
- **Delete Notes**: Remove notes you no longer need.
- **Responsive Design**: Looks and works great on any device, thanks to Tailwind CSS.

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- Python (v3.9+ recommended)

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the FastAPI development server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   The API will be available at `http://localhost:8000`.

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

## Open Source Inventory

The following primary open source components were used to build this application:

| Name | Version | License | Description |
|---|---|---|---|
| **[FastAPI](https://fastapi.tiangolo.com/)** | >=0.111.0 | MIT | Modern, fast web framework for building APIs with Python 3.8+ based on standard Python type hints. |
| **[Uvicorn](https://www.uvicorn.org/)** | >=0.30.1 | BSD-3-Clause | Lightning-fast ASGI server implementation, using uvloop and httptools. |
| **[SQLAlchemy](https://www.sqlalchemy.org/)** | >=2.0.30 | MIT | Python SQL toolkit and Object Relational Mapper. |
| **[Pydantic](https://docs.pydantic.dev/)** | >=2.7.4 | MIT | Data parsing and validation using Python type hints. |
| **[React](https://reactjs.org/)** | ^18.3.1 | MIT | A JavaScript library for building user interfaces. |
| **[Vite](https://vitejs.dev/)** | ^5.4.1 | MIT | Next generation frontend tooling. |
| **[react-markdown](https://github.com/remarkjs/react-markdown)** | ^9.0.1 | MIT | Markdown component for React. |
| **[Tailwind CSS](https://tailwindcss.com/)**| ^3.4.10 | MIT | A utility-first CSS framework for rapid UI development. |

## License
This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.
