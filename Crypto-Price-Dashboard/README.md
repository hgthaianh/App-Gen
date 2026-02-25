# Crypto Price Dashboard

A full-stack web application that displays real-time cryptocurrency prices and historical charts using the CoinGecko API. The backend caches API responses in Redis to reduce latency and avoid hitting rate limits.

## Tech Stack
-   **Backend**: Node.js, Express
-   **Cache**: Redis
-   **Frontend**: React (Vite)
-   **Charts**: Recharts

## Dependencies
This project relies on the following major components:
-   [Express](https://expressjs.com/) - Backend framework
-   [Redis](https://redis.io/) - In-memory data structure store
-   [React](https://reactjs.org/) - Frontend library for user interfaces
-   [Recharts](https://recharts.org/) - Composable charting library built on React components

## Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm install
npm start
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

> **Note**: A local Redis instance should be running on `localhost:6379`. If Redis is unavailable, the backend gracefully degradation by fetching directly from the API.

## License
This project is licensed under the **GNU General Public License v3.0**. See the [LICENSE](LICENSE) file for details.
