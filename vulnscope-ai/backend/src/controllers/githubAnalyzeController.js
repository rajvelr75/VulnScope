const simpleGit = require('simple-git');
const path = require('path');
const fs = require('fs');
const { Projects, Scans } = require('../models');
const { analyzeDirectory } = require('./analyze.controller');
const crypto = require('crypto');

const os = require('os');
const REPO_DIR = path.join(os.tmpdir(), 'vulnscope', 'repos');

// Ensure repo dir exists
if (!fs.existsSync(REPO_DIR)) {
    fs.mkdirSync(REPO_DIR, { recursive: true });
}

exports.analyzeGithub = async (req, res) => {
    try {
        const { repoUrl } = req.body;

        if (!repoUrl) {
            return res.status(400).json({ error: 'Repo URL is required' });
        }

        // Basic URL validation
        if (!repoUrl.startsWith('http')) {
            return res.status(400).json({ error: 'Invalid Repo URL' });
        }

        const repoName = repoUrl.split('/').pop().replace('.git', '');
        const uniqueId = crypto.randomUUID();
        const clonePath = path.join(REPO_DIR, `${repoName}-${uniqueId}`);

        console.log(`Cloning ${repoUrl} to ${clonePath}...`);

        await simpleGit().clone(repoUrl, clonePath);

        console.log('Clone complete. Analyzing...');

        const findings = analyzeDirectory(clonePath);

        // Save Project and Scan
        const project = new Projects({
            name: `GitHub: ${repoName}`,
            status: 'completed'
        });
        await project.save();

        const scan = new Scans({
            projectId: project._id,
            findings: findings,
            riskScore: findings.length * 5 // Simple scoring
        });
        await scan.save();

        // Cleanup (Optional: keep for debugging or cache)
        // fs.rmSync(clonePath, { recursive: true, force: true });

        res.json({ projectId: project._id, scanId: scan._id, findings, riskScore: scan.riskScore });

    } catch (error) {
        console.error('GitHub Analysis Error:', error);
        res.status(500).json({ error: error.message });
    }
};
