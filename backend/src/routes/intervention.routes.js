
const express = require('express');
const router = express.Router();

const interventionController = require('../controllers/intervention.controller');
const authenticate = require('../middlewares/authenticate.middleware');
const authorize = require('../middlewares/authorize.middleware');

router.post('/',authenticate,authorize('client'),interventionController.createIntervention);

router.get('/',authenticate,authorize('client'),interventionController.getInterventions);

router.get('/proches',authenticate,authorize('technicien'),interventionController.getNearbyInterventions);

router.get('/statistiques',authenticate,authorize('client'),interventionController.getStatistiquesClient);

router.get('/mes-interventions',authenticate,authorize('technicien'),interventionController.getMesInterventions);

router.get('/:id',authenticate,authorize('client'),interventionController.getInterventionById);

router.patch('/:id/prise-en-charge',authenticate,authorize('technicien'),interventionController.priseEnCharge);

router.patch('/:id/statut',authenticate,authorize('technicien'),interventionController.modifierStatut);


module.exports = router;
