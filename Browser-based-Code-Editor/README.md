# Browser-based Code Editor

A secure and powerful browser-based coding environment that allows developers to write and execute code remotely.

## Techstack
- **Backend**: Python **FastAPI** leveraging the **Docker SDK** for secure, isolated code execution containers.
- **Frontend**: A **React** application featuring the **Monaco Editor** for a VS Code-like editing experience in the browser.

## Functionality
Users can write Python or JavaScript in an advanced web editor. The code is sent to the backend, executed securely inside temporary Docker containers, and the output is returned in real-time.

## Compliance
This project relies on several third-party OSS tools. Their compliance details are as follows:

| Component | License | Purpose |
| :--- | :--- | :--- |
| **FastAPI** | MIT | High performance web framework for building the API |
| **Docker SDK** | Apache-2.0 | Python library for interacting with the Docker Engine API |
| **Uvicorn** | BSD 3-Clause | ASGI web server |
| **React** | MIT | UI library building the single-page application |
| **Monaco Editor** | MIT | Microsoft's browser-based code editor powering VS Code |

## License
**GNU LGPL v3**

This library is free software; you can redistribute it and/or modify it under the terms of the GNU Lesser General Public License as published by the Free Software Foundation; either version 3 of the License, or (at your option) any later version.
