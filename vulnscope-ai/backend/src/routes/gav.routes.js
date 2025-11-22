const express = require('express');
const router = express.Router();
const gavController = require('../controllers/gav.controller');

router.post('/extract', gavController.extractGav);

module.exports = router;
