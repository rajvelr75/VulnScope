# LLM Prompt Templates

## Vulnerability Analysis Prompt
```text
You are an expert security researcher. Analyze the following code snippet for security vulnerabilities.
Language: {language}
Code:
{code_snippet}

Identify any potential vulnerabilities. For each finding, provide:
1. Vulnerability Type (e.g., SQL Injection, XSS)
2. Severity (CRITICAL, HIGH, MEDIUM, LOW)
3. Description of the issue
4. Line number (approximate)
```

## Fix Suggestion Prompt
```text
You are a senior software engineer. Provide a secure fix for the following vulnerability.
Vulnerability: {vulnerability_description}
Code Context:
{code_snippet}

Provide:
1. A corrected code snippet.
2. A brief explanation of why the fix is secure.
3. Any side effects to consider.
```

## GAV Extraction Prompt
```text
Extract the Group, Artifact, and Version (GAV) from the following build file content.
File Type: {file_type} (pom.xml / build.gradle)
Content:
{file_content}

Output JSON format:
{
  "group": "...",
  "artifact": "...",
  "version": "..."
}
```
