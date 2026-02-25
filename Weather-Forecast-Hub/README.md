# Weather Forecast Hub

A beautiful, airy weather forecasting application built with a modern tech stack, offering an intuitive UI with smooth transitions and real-time feel.

## Features
- Search for current weather and 7-day forecast by city
- Modern, clean, and airy UI with Tailwind CSS and Framer Motion
- Save favorite cities to a PostgreSQL database for quick access
- Lucide React icons for crisp and clean weather visuals

## Tech Stack
### Frontend
- **React** (Vite)
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**
- **Axios**

### Backend
- **FastAPI**
- **PostgreSQL** (with psycopg2)
- **Uvicorn**
- **Pydantic**

## Setup and Installation

### Backend
1. Navigate to the `backend` directory.
2. Ensure you have Python 3.8+ installed.
3. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set up a PostgreSQL database and configure the `.env` file (or export the `DATABASE_URL` environment variable) in the `backend` directory:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/weatherdb
   ```
5. Run the server:
   ```bash
   uvicorn main:app --reload
   ```

### Frontend
1. Navigate to the `frontend` directory.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Open Source Inventory (OSS Table)

| Component / Dependency | License | Description |
| ---------------------- | ------- | ----------- |
| React                  | MIT     | Frontend library for building user interfaces. |
| Vite                   | MIT     | Frontend tooling for fast development. |
| Tailwind CSS           | MIT     | Utility-first CSS framework. |
| Framer Motion          | MIT     | Animation library for React. |
| Lucide React           | ISC     | Icon library for React applications. |
| Axios                  | MIT     | Promise based HTTP client for the browser and node.js. |
| FastAPI                | MIT     | Modern, fast web framework for building APIs with Python. |
| PostgreSQL             | PostgreSQL | Advanced open source relational database. |
| psycopg2               | LGPL    | PostgreSQL database adapter for the Python programming language. |
| Uvicorn                | BSD     | ASGI web server implementation for Python. |
| Pydantic               | MIT     | Data validation and settings management using python type annotations. |

## License

ISC License

Copyright (c) 2026

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
