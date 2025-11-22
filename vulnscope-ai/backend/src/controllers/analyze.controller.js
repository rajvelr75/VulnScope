const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');
const { Projects, Scans } = require('../models');
const javaService = require('../services/ast/java.service');
const pythonService = require('../services/ast/python.service');
const jsService = require('../services/ast/js.service');

const analyzeDirectory = (dir) => {
    const findings = [];

    function scan(currentDir) {
        const files = fs.readdirSync(currentDir);
        files.forEach(file => {
            const fullPath = path.join(currentDir, file);
            const stat = fs.statSync(fullPath);

            if (stat.isDirectory()) {
                if (file !== '.git' && file !== 'node_modules') { // Skip .git and node_modules
                    scan(fullPath);
                }
            } else {
                const content = fs.readFileSync(fullPath, 'utf8');
                const ext = path.extname(file);

                let fileFindings = [];
                if (ext === '.java') {
                    fileFindings = javaService.analyzeJava(content);
                } else if (ext === '.py') {
                    fileFindings = pythonService.analyzePython(content);
                } else if (ext === '.js') {
                    fileFindings = jsService.analyzeJs(content);
                }

                fileFindings.forEach(f => {
                    findings.push({ ...f, file: path.relative(dir, fullPath) });
                });
            }
        });
    }

    scan(dir);
    return findings;
};

exports.analyzeDirectory = analyzeDirectory;

exports.analyzeProject = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const zipPath = req.file.path;
        const extractPath = path.join('uploads', req.file.filename + '_extracted');

        // Unzip
        const zip = new AdmZip(zipPath);
        zip.extractAllTo(extractPath, true);

        const findings = analyzeDirectory(extractPath);

        // Save Project and Scan
        const project = new Projects({
            name: req.file.originalname,
            status: 'completed'
        });
        await project.save();

        const scan = new Scans({
            projectId: project._id,
            findings: findings,
            riskScore: findings.length * 5 // Simple scoring
        });
        await scan.save();

        // Cleanup
        // fs.rmSync(extractPath, { recursive: true, force: true });
        // fs.unlinkSync(zipPath);

        res.json({ projectId: project._id, scanId: scan._id, findings, riskScore: scan.riskScore });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};
