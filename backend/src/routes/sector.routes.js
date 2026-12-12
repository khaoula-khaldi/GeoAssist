const express = require('express');
const sectorController = require('../controllers/sector.controller');
const authenticate = require('../middlewares/authenticate.middleware');
const authorize = require ('../middlewares/authorize.middleware');

const router = express.Router();

router.get('/',authenticate,authorize('client'), sectorController.getActiveSectors);

module.exports = router;