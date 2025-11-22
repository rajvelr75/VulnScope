# System Architecture

## Overview
VulnScope AI is a full-stack application designed to automate vulnerability discovery and dependency analysis. It follows a microservices-ready architecture with a clear separation of concerns between the frontend, backend, and database.

## Components

### Frontend
- **Framework**: React (Vite)
- **Styling**: TailwindCSS
- **State Management**: React Hooks
- **Routing**: React Router
- **Role**: Provides the user interface for uploading projects, viewing analysis results, and interacting with the system.

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **Role**: Handles API requests, processes file uploads, performs AST analysis, and manages data persistence.

### Analysis Engine
- **AST Parsing**: Custom logic using regex and AST libraries (Acorn for JS) to identify vulnerable patterns in Java, Python, and JavaScript.
- **AI Integration**: Mocked integration with Google Gemini API for generating fix suggestions and advanced analysis.
# System Architecture

## Overview
VulnScope AI is a full-stack application designed to automate vulnerability discovery and dependency analysis. It follows a microservices-ready architecture with a clear separation of concerns between the frontend, backend, and database.

## Components

### Frontend
- **Framework**: React (Vite)
- **Styling**: TailwindCSS
- **State Management**: React Hooks
- **Routing**: React Router
- **Role**: Provides the user interface for uploading projects, viewing analysis results, and interacting with the system.

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **Role**: Handles API requests, processes file uploads, performs AST analysis, and manages data persistence.

### Analysis Engine
- **AST Parsing**: Custom logic using regex and AST libraries (Acorn for JS) to identify vulnerable patterns in Java, Python, and JavaScript.
- **AI Integration**: Mocked integration with Google Gemini API for generating fix suggestions and advanced analysis.

### Data Storage
- **MongoDB**: Stores project metadata, scan results, CVE cache, and user information.
- **File System**: Temporarily stores uploaded zip files and extracted code during analysis.

## Data Flow
130. **Input**: User provides a GitHub Repository URL or uploads a zip file.
31. **Processing**: 
    - **Zip**: Backend extracts the file.
    - **GitHub**: Backend clones the repository to a temporary directory.
32. **Analysis**: Each file is passed through the language-specific AST analyzer.
4. **Storage**: Findings are aggregated and stored in MongoDB linked to the Project.
5. **Visualization**: Frontend polls/fetches the results and displays them on the Dashboard.
6. **Remediation**: User requests a fix; Backend (mock) generates a suggestion using AI templates.

## Docker Support
The entire stack is containerized using Docker and orchestrated with Docker Compose, ensuring consistent environments across development and production.
