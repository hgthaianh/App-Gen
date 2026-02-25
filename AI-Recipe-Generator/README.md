# AI Recipe Generator

An AI-powered web application that generates delicious recipes based on the ingredients you provide. Built with a modern tech stack featuring FastAPI, Motor (async MongoDB driver), React, and Material UI.

## Features

- **Ingredient Input**: Add ingredients via a sleek, interactive interface
- **AI-Powered Generation**: Uses Google Gemini AI to generate recipes from your ingredients
- **Recipe History**: Browse previously generated recipes stored in MongoDB
- **Responsive Design**: Modern dark-themed UI built with Material UI

## Tech Stack

### Backend
- **[FastAPI](https://fastapi.tiangolo.com/)** — High-performance Python web framework
- **[Motor](https://motor.readthedocs.io/)** — Asynchronous MongoDB driver for Python
- **[Pydantic](https://docs.pydantic.dev/)** — Data validation using Python type annotations
- **[Google GenAI](https://ai.google.dev/)** — Gemini AI for recipe generation
- **[Uvicorn](https://www.uvicorn.org/)** — ASGI server

### Frontend
- **[React](https://react.dev/)** — UI library
- **[Material UI (MUI)](https://mui.com/)** — React component library
- **[Vite](https://vitejs.dev/)** — Build tool and dev server
- **[Axios](https://axios-http.com/)** — HTTP client

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- MongoDB (running locally or a connection URI)
- Google Gemini API key

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate   # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file in the `backend/` directory:
```env
MONGO_URL=mongodb://localhost:27017
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the backend server:
```bash
uvicorn main:app --reload --port 8000
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend dev server proxies API requests to `http://localhost:8000`.

## Open Source Software Components

This project is built with the following open source components:

| Component | Version | License | Description |
|-----------|---------|---------|-------------|
| **[FastAPI](https://github.com/tiangolo/fastapi)** | 0.115.x | MIT | High-performance Python web framework for building APIs |
| **[Motor](https://github.com/mongodb/motor)** | 3.x | Apache License 2.0 | Asynchronous Python driver for MongoDB, built on PyMongo and Tornado/asyncio |
| **[Pydantic](https://github.com/pydantic/pydantic)** | 2.x | MIT | Data validation library using Python type hints |
| **[Uvicorn](https://github.com/encode/uvicorn)** | 0.32.x | BSD 3-Clause | Lightning-fast ASGI server implementation |
| **[python-dotenv](https://github.com/theskumar/python-dotenv)** | 1.x | BSD 3-Clause | Read key-value pairs from `.env` files |
| **[google-genai](https://github.com/googleapis/python-genai)** | 1.x | Apache License 2.0 | Google Generative AI SDK for Python |
| **[React](https://github.com/facebook/react)** | 18.x | MIT | A JavaScript library for building user interfaces |
| **[Material UI (MUI)](https://github.com/mui/material-ui)** | 5.x | MIT | React component library implementing Google's Material Design |
| **[Vite](https://github.com/vitejs/vite)** | 5.x | MIT | Next-generation frontend build tool |
| **[Axios](https://github.com/axios/axios)** | 1.x | MIT | Promise-based HTTP client for browser and Node.js |
| **[Emotion](https://github.com/emotion-js/emotion)** | 11.x | MIT | CSS-in-JS library used by MUI for styling |

> **Note on Motor**: Motor is the officially recommended async driver for MongoDB in Python. It wraps PyMongo and provides first-class `asyncio` support, making it ideal for use with FastAPI's async endpoints. Motor is licensed under the **Apache License 2.0**.

> **Note on Material UI (MUI)**: MUI is a comprehensive React component library that implements Google's Material Design guidelines. It provides a rich set of customizable, accessible UI components. MUI is licensed under the **MIT License**.

## License

This project is licensed under the **BSD 3-Clause License**. See the [LICENSE](./LICENSE) file for details.
