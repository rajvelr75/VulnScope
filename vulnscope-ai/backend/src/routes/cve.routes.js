const express = require('express');
const router = express.Router();
const cveController = require('../controllers/cve.controller');

router.get('/:id', cveController.getCveById);

module.exports = router;
