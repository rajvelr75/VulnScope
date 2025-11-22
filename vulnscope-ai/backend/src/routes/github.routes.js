const express = require('express');
const router = express.Router();
const githubController = require('../controllers/githubAnalyzeController');

router.post('/github', githubController.analyzeGithub);

module.exports = router;
