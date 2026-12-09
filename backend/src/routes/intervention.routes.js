
const express = require('express');
const router = express.Router();

const interventionController = require('../controllers/intervention.controller');
const authenticate = require('../middlewares/authenticate.middleware');
const authorize = require('../middlewares/authorize.middleware');

router.post('/',authenticate,authorize('client'),interventionController.createIntervention);

module.exports = router;
