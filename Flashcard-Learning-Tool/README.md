# Flashcard Learning Tool

A full-stack flashcard application with **spaced repetition** for efficient learning. Create decks of flashcards, study them with beautiful 3D card-flip animations, and let the SM-2 algorithm schedule your reviews for maximum retention.

## Features

- **Deck Management** — Create, edit, and delete flashcard decks
- **Card CRUD** — Add, edit, and remove flashcards within decks
- **Spaced Repetition (SM-2)** — Cards are scheduled for review based on your performance using the SuperMemo SM-2 algorithm
- **3D Card Flip Animation** — Smooth, satisfying flip animations powered by Framer Motion
- **Review Sessions** — Study due cards with quality rating (Again / Hard / Good / Easy)
- **Progress Tracking** — Visual progress bar during review sessions
- **Modern Dark UI** — Premium glassmorphism design with Inter typography

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Node.js, Express, Mongoose |
| **Database** | MongoDB |
| **Frontend** | React 18 (Vite) |
| **Animations** | Framer Motion |
| **HTTP Client** | Axios |
| **Routing** | React Router v7 |

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **MongoDB** running locally on `mongodb://localhost:27017`

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend API will start on `http://localhost:5000`.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173` and proxy API requests to the backend.

## API Endpoints

### Decks

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/decks` | List all decks |
| POST | `/api/decks` | Create a new deck |
| GET | `/api/decks/:id` | Get a single deck |
| PUT | `/api/decks/:id` | Update a deck |
| DELETE | `/api/decks/:id` | Delete a deck and its cards |

### Cards

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cards/deck/:deckId` | List all cards in a deck |
| GET | `/api/cards/deck/:deckId/review` | Get cards due for review |
| POST | `/api/cards` | Create a new card |
| PUT | `/api/cards/:id` | Update a card |
| DELETE | `/api/cards/:id` | Delete a card |
| POST | `/api/cards/:id/review` | Submit review quality (0-5) |

## Spaced Repetition Algorithm

This app uses the **SM-2 (SuperMemo 2)** algorithm:

1. Cards start with ease factor **2.5** and interval **0** days
2. After a successful review (quality ≥ 3), the interval increases based on the ease factor
3. Failed reviews (quality < 3) reset the card to be reviewed again the next day
4. The ease factor adjusts over time based on your performance

## Open Source Inventory

| Component | Version | License | URL |
|-----------|---------|---------|-----|
| Express | ^4.21.2 | MIT | https://expressjs.com |
| Mongoose | ^8.9.5 | MIT | https://mongoosejs.com |
| React | ^18.3.1 | MIT | https://react.dev |
| Framer Motion | ^11.18.0 | MIT | https://www.framer.com/motion |

## License

This project is licensed under the **Apache License 2.0** — see the [LICENSE](LICENSE) file for details.
