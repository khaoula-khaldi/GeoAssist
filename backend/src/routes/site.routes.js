const express = require('express');
const siteController = require('../controllers/site.controller');

const authenticate = require('../middlewares/authenticate.middleware');
const authorize = require('../middlewares/authorize.middleware');

const router = express.Router();

router.get('/',authenticate,authorize('client'),siteController.getMySites);

module.exports = router;