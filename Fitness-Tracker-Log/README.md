# Fitness Tracker Log

A comprehensive fitness tracker application that enables users to record their daily exercises (sets, reps, weight) and visualize their weekly progress through beautiful interactive charts. The application features a premium dark-themed UI with fluid interactions and modern aesthetic.

## Tech Stack

### Backend
* **Python 3 / FastAPI**: High performance, modern web framework for building APIs.
* **SQLAlchemy**: The Python SQL toolkit and Object Relational Mapper.
* **SQLite**: Lightweight database for storing exercise logs.

### Frontend
* **React**: A JavaScript library for building user interfaces.
* **Vite**: Next Generation Frontend Tooling.
* **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
* **Recharts**: A composable charting library built on React components.
* **Lucide React**: Beautiful & consistent icons.

## Features

1. **Log Daily Exercises**: Record date, exercise name, sets, and reps with an optional weight field.
2. **Weekly Activity Visualization**: Interactive bar charts showcasing weekly volume in total sets and reps for the last 7 days.
3. **Recent Logs Timeline**: Scrollable list of recent workouts.
4. **Premium Design**: Modern aesthetic, vibrant dark mode colors with glassmorphism effects.

## Quick Start

### Backend
1. Navigate to the \`backend\` directory:
   \`\`\`bash
   cd backend
   \`\`\`
2. Install Python dependencies:
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`
3. Run the FastAPI development server:
   \`\`\`bash
   uvicorn main:app --reload
   \`\`\`
   The API will be available at \`http://127.0.0.1:8000\`.

### Frontend
1. Navigate to the \`frontend\` directory:
   \`\`\`bash
   cd frontend
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`
   The application will be available at \`http://localhost:5173\` (or another port specified by Vite).

## Open Source Inventory

This project relies on several key open-source libraries. Below is the OSS inventory for scanner compatibility.

| Dependency      | Version  | Ecosystem | License |
| :---            | :---:    | :---:     | :---:   |
| FastAPI         | >=0.111.0| Python    | MIT     |
| Uvicorn         | >=0.30.0 | Python    | BSD-3   |
| SQLAlchemy      | >=2.0.30 | Python    | MIT     |
| Pydantic        | >=2.7.4  | Python    | MIT     |
| React           | ^18.3.1  | npm       | MIT     |
| React DOM       | ^18.3.1  | npm       | MIT     |
| Recharts        | ^2.12.7  | npm       | MIT     |
| Vite            | ^5.3.1   | npm       | MIT     |
| Tailwind CSS    | ^3.4.4   | npm       | MIT     |
| Lucide React    | ^0.394.0 | npm       | ISC     |

## License

This project is licensed under the [MIT License](LICENSE).
