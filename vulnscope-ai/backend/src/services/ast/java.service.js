// Simple regex-based "AST" for Java (Mocking Tree-sitter for simplicity as per prompt "patterns / Tree-sitter-like matching")
exports.analyzeJava = (code) => {
    const findings = [];
    const lines = code.split('\n');

    lines.forEach((line, index) => {
        // Example: SQL Injection detection
        if (line.match(/Statement\.execute\(".*"\s*\+\s*.*\)/) || line.match(/executeQuery\(".*"\s*\+\s*.*\)/)) {
            findings.push({
                line: index + 1,
                vulnId: 'JAVA-SQLI',
                severity: 'HIGH',
                description: 'Potential SQL Injection detected (concatenation in SQL query)'
            });
        }

        // Example: Hardcoded credentials
        if (line.match(/password\s*=\s*".*"/)) {
            findings.push({
                line: index + 1,
                vulnId: 'JAVA-CRED',
                severity: 'MEDIUM',
                description: 'Potential hardcoded password'
            });
        }
    });

    return findings;
};
