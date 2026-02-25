# Video Streaming Portal

A modern, highly responsive video streaming portal with custom controls and a premium dark mode design.

## Features
- **Upload Videos**: Securely upload `mp4` videos along with a title and description.
- **Browse Videos**: View all uploaded videos in an intuitive grid layout.
- **Custom Player**: Stream video files seamlessly with fluid, custom video playback controls.

## Tech Stack
This project leverages a robust and modern stack:
- **Backend**: Node.js, Express
- **Database**: MongoDB (with Mongoose for metadata storage)
- **Frontend**: React (Vite)
- **Video Player**: video.js

### Open Source Dependencies
| Dependency | Type | Description |
|---|---|---|
| **Mongoose** | Backend | MongoDB object modeling for metadata storage |
| **Express** | Backend | Fast, unopinionated web framework for Node.js |
| **React** | Frontend | User interface library |
| **video.js** | Frontend | Custom HTML5 Video Player |

## Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally or via MongoDB Atlas)

### Backend Setup
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Express server:
   ```bash
   node server.js
   ```
   > The backend runs on `http://localhost:5000`

### Frontend Setup
1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   > The frontend runs on `http://localhost:3000`

## License

This project is licensed under the **GNU LGPL v3** License. See the LICENSE file for details.
