exports.analyzePython = (code) => {
    const findings = [];
    const lines = code.split('\n');

    lines.forEach((line, index) => {
        // Example: Eval usage
        if (line.match(/eval\(.*\)/)) {
            findings.push({
                line: index + 1,
                vulnId: 'PY-EVAL',
                severity: 'CRITICAL',
                description: 'Use of eval() is dangerous'
            });
        }

        // Example: Subprocess with shell=True
        if (line.match(/subprocess\.call\(.*shell=True.*\)/) || line.match(/subprocess\.Popen\(.*shell=True.*\)/)) {
            findings.push({
                line: index + 1,
                vulnId: 'PY-SHELL',
                severity: 'HIGH',
                description: 'subprocess call with shell=True'
            });
        }
    });

    return findings;
};
