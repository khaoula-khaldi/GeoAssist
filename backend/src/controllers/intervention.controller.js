
const interventionService = require('../services/intervention.service');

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

module.exports = {
    createIntervention
};
