
const express = require('express');
const router = express.Router();

const technicienController = require('../controllers/technicien.controller');

const authenticate = require('../middlewares/authenticate.middleware');
const authorize = require('../middlewares/authorize.middleware');

router.patch('/me/position',authenticate,authorize('technicien'),technicienController.updatePosition);

router.patch('/me/disponibilite',authenticate,authorize('technicien'),technicienController.updateDisponibilite);

router.get('/me/position',authenticate,authorize('technicien'),technicienController.getPosition);

module.exports = router;
