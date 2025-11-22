const javaService = require('../src/services/ast/java.service');
const pythonService = require('../src/services/ast/python.service');
const jsService = require('../src/services/ast/js.service');

describe('AST Analysis Tests', () => {

    test('Java - Detect SQL Injection', () => {
        const code = `
      public void badMethod(String input) {
        Statement.execute("SELECT * FROM table WHERE id = " + input);
      }
    `;
        const findings = javaService.analyzeJava(code);
        expect(findings).toHaveLength(1);
        expect(findings[0].vulnId).toBe('JAVA-SQLI');
    });

    test('Python - Detect Eval', () => {
        const code = `
      def calc(expr):
        return eval(expr)
    `;
        const findings = pythonService.analyzePython(code);
        expect(findings).toHaveLength(1);
        expect(findings[0].vulnId).toBe('PY-EVAL');
    });

    test('JS - Detect Eval', () => {
        const code = `
      function execute(code) {
        eval(code);
      }
    `;
        const findings = jsService.analyzeJs(code);
        expect(findings).toHaveLength(1);
        expect(findings[0].vulnId).toBe('JS-EVAL');
    });

});
