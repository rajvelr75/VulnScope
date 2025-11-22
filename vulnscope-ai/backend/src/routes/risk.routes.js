const express = require('express');
const router = express.Router();
const riskController = require('../controllers/risk.controller');

router.post('/score', riskController.calculateRiskScore);

module.exports = router;
