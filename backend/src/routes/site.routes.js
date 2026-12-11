const express = require('express');
const siteController = require('../controllers/site.controller');

const authenticate = require('../middlewares/authenticate.middleware');
const authorize = require('../middlewares/authorize.middleware');

const router = express.Router();

router.get('/',authenticate,authorize('client'),siteController.getMySites);
router.patch('/:id',authenticate,authorize('client'),siteController.updateSite);
router.get('/:id', authenticate, authorize('client'), siteController.getSiteById);
router.post('/',authenticate,authorize('client'),siteController.createSite);

module.exports = router;







