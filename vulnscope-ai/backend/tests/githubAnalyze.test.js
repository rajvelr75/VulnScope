const request = require('supertest');
const express = require('express');
const githubRoutes = require('../src/routes/github.routes');
const githubController = require('../src/controllers/githubAnalyzeController');

// Mock simple-git
jest.mock('simple-git', () => {
    return () => ({
        clone: jest.fn().mockResolvedValue(true)
    });
});

// Mock models
jest.mock('../src/models', () => ({
    Projects: class {
        constructor() { this._id = 'mock_project_id'; }
        save() { return Promise.resolve(); }
    },
    Scans: class {
        constructor() { this._id = 'mock_scan_id'; this.riskScore = 10; }
        save() { return Promise.resolve(); }
    }
}));

// Mock analyzeDirectory
jest.mock('../src/controllers/analyze.controller', () => ({
    analyzeDirectory: jest.fn().mockReturnValue([
        { file: 'test.js', vulnId: 'JS-EVAL', severity: 'CRITICAL', description: 'Eval detected' }
    ])
}));

const app = express();
app.use(express.json());
app.use('/api/analyze', githubRoutes);

describe('GitHub Analysis API', () => {

    test('POST /api/analyze/github - Success', async () => {
        const res = await request(app)
            .post('/api/analyze/github')
            .send({ repoUrl: 'https://github.com/test/repo' });

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('projectId');
        expect(res.body).toHaveProperty('findings');
        expect(res.body.findings).toHaveLength(1);
    });

    test('POST /api/analyze/github - Missing URL', async () => {
        const res = await request(app)
            .post('/api/analyze/github')
            .send({});

        expect(res.statusCode).toBe(400);
        expect(res.body.error).toBe('Repo URL is required');
    });

    test('POST /api/analyze/github - Invalid URL', async () => {
        const res = await request(app)
            .post('/api/analyze/github')
            .send({ repoUrl: 'ftp://invalid-url' });

        expect(res.statusCode).toBe(400);
        expect(res.body.error).toBe('Invalid Repo URL');
    });

});
