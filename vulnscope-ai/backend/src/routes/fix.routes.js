const express = require('express');
const router = express.Router();
const fixController = require('../controllers/fix.controller');

router.post('/suggest', fixController.suggestFix);

module.exports = router;
