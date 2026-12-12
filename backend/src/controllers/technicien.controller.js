
const technicienService = require('../services/technicien.service');

const updatePosition = async (req, res, next) => {
    try {
        const technicien = await technicienService.updatePosition(
            req.user.id,
            req.body
        );

        return res.status(200).json({
            status: 'success',
            message: 'Position mise à jour avec succès',
            data: technicien
        });

    } catch (error) {
        next(error);
    }
};


const updateDisponibilite = async (req, res, next) => {
    try {
        const technicien = await technicienService.updateDisponibilite(
            req.user.id,
            req.body
        );

        return res.status(200).json({
            status: 'success',
            message: 'Disponibilité mise à jour avec succès',
            data: technicien
        });

    } catch (error) {
        next(error);
    }
};

const getPosition = async (req, res, next) => {
    try {
        const position = await technicienService.getPosition(req.user.id);

        res.status(200).json({
            status: 'success',
            data: position
        });
    } catch (error) {
        next(error);
    }
};

const getMyIntervention = async (req, res, next) => {
    try {
        const intervention = await technicienService.getMyIntervention(
            req.user.id
        );

        res.status(200).json({
            status: 'success',
            data: {
                intervention
            }
        });

    } catch (error) {
        next(error);
    }
};
module.exports = {
    updatePosition,
    updateDisponibilite,
    getPosition,
    getMyIntervention
};
