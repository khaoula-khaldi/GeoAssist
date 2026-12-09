
const interventionService = require('../services/intervention.service');

// Créer une intervention
const createIntervention = async (req, res, next) => {
    try {
        const intervention = await interventionService.createIntervention(
            req.user.id,
            req.body
        );

        return res.status(201).json({
            status: 'success',
            message: 'Intervention créée avec succès',
            data: intervention
        });

    } catch (error) {
        next(error);
    }
};

// Récupérer la liste des interventions
const getInterventions = async (req, res, next) => {
    try {
        const interventions = await interventionService.getInterventions(
            req.user.id,
            req.query
        );

        return res.status(200).json({
            status: 'success',
            data: interventions
        });

    } catch (error) {
        next(error);
    }
};

// Récupérer le détail d'une intervention
const getInterventionById = async (req, res, next) => {
    try {
        const intervention = await interventionService.getInterventionById(
            req.user.id,
            req.params.id
        );

        return res.status(200).json({
            status: 'success',
            data: intervention
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createIntervention,
    getInterventions,
    getInterventionById
};
