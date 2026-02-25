# IoT Device Manager

This project is an IoT Device Manager containing an interactive high-density data grid to monitor connected device statuses and update configurations in real-time.

## Tech Stack

This project uses the following technologies:
- **Backend:** [FastAPI](https://fastapi.tiangolo.com/) with [Redis](https://redis.io/) (`redis-py`) for real-time status caching.
- **Frontend:** [React](https://reactjs.org/) with [React-table](https://react-table.tanstack.com/) for a high-density data grid and [Tailwind CSS](https://tailwindcss.com/) for styling.

## Open Source Dependencies

| Dependency  | Description | License |
| ----------- | ----------- | ------- |
| **FastAPI** | Modern, fast web framework for building APIs with Python | MIT |
| **Redis**   | In-memory data structure store, used as a database, cache, and message broker (`redis-py`) | MIT |
| **React**   | A JavaScript library for building user interfaces | MIT |
| **React-table** | Headless UI for building powerful tables & datagrids (`@tanstack/react-table`) | MIT |

## License

This project is licensed under the Mozilla Public License 2.0. See the `LICENSE` file for details.
