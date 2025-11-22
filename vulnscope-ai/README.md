# VulnScope AI

VulnScope AI is an automated vulnerable method discovery and GAV extraction system. It leverages AST analysis and AI-powered insights to identify security risks in Java, Python, and JavaScript projects and suggest remediation strategies.

## 📄 Documentation
- [Project Brief](docs/brief.md)
- [Architecture](docs/architecture.md)
- [API Design](docs/api-design.md)
- [Prompts](docs/prompts.md)
- **Original Brief**: `/mnt/data/GenAI Hackathon Chennai 2025 - Problem Statements.pdf`

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Docker & Docker Compose
- MongoDB (if running locally without Docker)

### 📂 Folder Structure Recreation
If you need to recreate the folder structure manually, run:

```bash
mkdir -p vulnscope-ai/backend/src/controllers vulnscope-ai/backend/src/services/ast vulnscope-ai/backend/src/routes vulnscope-ai/backend/src/models vulnscope-ai/backend/src/utils vulnscope-ai/backend/tests
mkdir -p vulnscope-ai/frontend/src/pages vulnscope-ai/frontend/src/components vulnscope-ai/frontend/src/services vulnscope-ai/frontend/public
mkdir -p vulnscope-ai/adk-dataset vulnscope-ai/samples vulnscope-ai/docs
```

### 🔧 Installation & Setup

#### 1. Backend
```bash
cd vulnscope-ai/backend
npm install
cp .env.example .env
# Edit .env with your keys (GEMINI_API_KEY is optional for mock mode)
npm run dev
```

#### 2. Frontend
```bash
cd vulnscope-ai/frontend
npm install
cp .env.example .env
npm run dev
```

### 🐳 Docker Deployment
To run the entire stack (Backend + Frontend + MongoDB) using Docker Compose:

```bash
cd vulnscope-ai
docker-compose up --build
```
Access the application at `http://localhost:5173`.

### 🧪 Running Tests
To run the backend AST unit tests:

```bash
cd vulnscope-ai/backend
npm test
```

### 📦 Using GitHub Scanning
1. Go to the **Analyze GitHub Repository** page in the web interface.
2. Enter a public GitHub repository URL (e.g., `https://github.com/OWASP/NodeGoat`).
3. Click **Scan Repository**.
4. View the results on the **Dashboard**.

#### CLI Usage
You can also trigger a scan via curl:

```bash
curl -X POST http://localhost:4000/api/analyze/github \
-H "Content-Type: application/json" \
-d '{"repoUrl": "https://github.com/user/project"}'
```

## 🛠 Tech Stack
- **Backend**: Node.js, Express, Mongoose
- **Frontend**: React, Vite, TailwindCSS
- **Database**: MongoDB
- **Analysis**: Custom AST Logic (Acorn for JS, Regex/Patterns for Java/Python)
- **AI**: Google Gemini API (Mocked if key missing)

## 📝 License
MIT
