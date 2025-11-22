const express = require('express');
const router = express.Router();
const analyzeController = require('../controllers/analyze.controller');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.post('/project', upload.single('file'), analyzeController.analyzeProject);

module.exports = router;
