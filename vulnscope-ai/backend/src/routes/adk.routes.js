const express = require('express');
const router = express.Router();
const adkController = require('../controllers/adk.controller');

router.get('/query', adkController.queryAdk);

module.exports = router;
