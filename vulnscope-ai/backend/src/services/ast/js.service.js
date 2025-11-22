const acorn = require('acorn');
const walk = require('acorn-walk');

exports.analyzeJs = (code) => {
    const findings = [];

    try {
        const ast = acorn.parse(code, { ecmaVersion: 2020 });

        walk.simple(ast, {
            CallExpression(node) {
                if (node.callee.name === 'eval') {
                    findings.push({
                        line: node.loc ? node.loc.start.line : 0, // Acorn needs locations option for line numbers, simplified here
                        vulnId: 'JS-EVAL',
                        severity: 'CRITICAL',
                        description: 'Use of eval() is dangerous'
                    });
                }
            }
        });

        // Fallback regex for things Acorn might miss or if location is needed easily without options
        const lines = code.split('\n');
        lines.forEach((line, index) => {
            if (line.includes('innerHTML')) {
                findings.push({
                    line: index + 1,
                    vulnId: 'JS-XSS',
                    severity: 'HIGH',
                    description: 'Potential XSS via innerHTML'
                });
            }
        });

    } catch (e) {
        // console.error("JS Parse error", e);
    }

    return findings;
};
