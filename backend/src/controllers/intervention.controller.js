
const interventionService = require('../services/intervention.service');

const createIntervention = async (req, res, next) => {
    try {
        const intervention = await interventionService.createIntervention(req.user.id,req.body);

        return res.status(201).json({
            status: 'success',
            message: 'Intervention créée avec succès',
            data: intervention
        });

    } catch (error) {
        next(error);
    }
};

const getInterventions = async (req, res, next) => {
    try {
        const interventions = await interventionService.getInterventions(req.user.id,req.query);

        return res.status(200).json({
            status: 'success',
            data: interventions
        });

    } catch (error) {
        next(error);
    }
};

const getInterventionById = async (req, res, next) => {
    try {
        const intervention = await interventionService.getInterventionById(req.user.id,req.params.id);

        return res.status(200).json({
            status: 'success',
            data: intervention
        });

    } catch (error) {
        next(error);
    }
};

const getNearbyInterventions = async (req, res, next) => {
    try {
        const { rayon } = req.query;
        const technicienId = req.user.id;

        const interventions = await interventionService.findNearbyIntervention(technicienId,rayon);

        return res.status(200).json({
            success: true,
            count: interventions.length,
            data: interventions
        });

    } catch (error) {
        next(error);
    }
};

const priseEnCharge = async (req, res, next) => {
    try {
        const technicienId = req.user.id;
        const interventionId = req.params.id;
        const { rayon } = req.body;

        const intervention = await interventionService.priseEnCharge(
            technicienId,
            interventionId,
            rayon
        );

        return res.status(200).json({
            status: 'success',
            message: 'Intervention prise en charge avec succès',
            data: intervention
        });

    } catch (error) {
        next(error);
    }
};

const modifierStatut = async (req, res, next) => {
    try {
        const intervention = await interventionService.modifierStatut(
            req.user.id,
            req.params.id,
            req.body.status
        );

        res.status(200).json({
            status: 'success',
            message: 'Statut de lintervention mis à jour',
            data: { intervention }
        });
    } catch (error) {
        next(error);
    }
};



const getStatistiquesClient = async (req, res, next) => {
    try {
        const statistiques = await interventionService.getStatistiquesClient(
            req.user.id,
            req.query
        );

        return res.status(200).json({
            status: 'success',
            data: {
                statistiques
            }
        });
    } catch (error) {
        next(error);
    }
};

const getMesInterventions = async (req, res, next) => {
    try {
        const interventions = await interventionService.getMesInterventions(
            req.user.id,
            req.query
        );

        return res.status(200).json({
            status: 'success',
            results: interventions.length,
            data: {
                interventions
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createIntervention,
    getInterventions,
    getInterventionById,
    getNearbyInterventions,
    priseEnCharge,
    modifierStatut,
    getStatistiquesClient,
    getMesInterventions
};
