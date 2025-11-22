# API Design

## Base URL
`http://localhost:4000/api`

## Endpoints

### CVE
- **GET** `/cve/:id`
  - Fetches details for a specific CVE.
  - **Response**: `{ cveId, details: { description, severity, ... } }`

### Analysis
- **POST** `/analyze/project`
  - Uploads and analyzes a project zip file.
  - **Body**: `multipart/form-data` (file)
  - **Response**: `{ projectId, scanId, findings: [...], riskScore }`

### GitHub Analysis
- **POST** `/analyze/github`
  - Clones and analyzes a GitHub repository.
  - **Body**: `{ "repoUrl": "https://github.com/user/project" }`
  - **Response**: `{ projectId, scanId, findings: [...], riskScore }`

### GAV Extraction
- **POST** `/gav/extract`
  - Extracts GAV coordinates from a build file.
  - **Body**: `{ fileName, fileContent }`
  - **Response**: `{ group, artifact, version }`

### Risk Scoring
- **POST** `/risk/score`
  - Calculates risk score based on findings.
  - **Body**: `{ findings: [...] }`
  - **Response**: `{ riskScore, level }`

### Fix Suggestions
- **POST** `/fix/suggest`
  - Generates a fix for a vulnerability.
  - **Body**: `{ code, vulnerability }`
  - **Response**: `{ suggestion, details }`

### ADK Query
- **GET** `/adk/query`
  - Queries the mock ADK dataset.
  - **Query Params**: `group`, `artifact`
  - **Response**: `[ { group, artifact, latest_version, ... } ]`
