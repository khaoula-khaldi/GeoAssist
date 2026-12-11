
const technicienRepository = require('../repositories/technicien.repository');
const AppError = require('../utils/AppError');

const getPosition = async (technicienId) => {
    const technicien = await technicienRepository.getPosition(technicienId);

    if (!technicien || !technicien.localisation) {
        throw new AppError('Position du technicien introuvable', 404);
    }

    return technicien.localisation;
};
const updatePosition = async (technicienId, data) => {

    if (!data.geometry) {
        throw new AppError('La position est obligatoire', 400);
    }

    const { type, coordinates } = data.geometry;

    if (type !== 'Point') {
        throw new AppError('Le type GeoJSON doit être Point', 400);
    }

    if (!Array.isArray(coordinates) || coordinates.length !== 2) {
        throw new AppError('Les coordonnées doivent contenir longitude et latitude',400);
    }

    const [longitude, latitude] = coordinates;

    if ( typeof longitude !== 'number' || typeof latitude !== 'number' ||
        !Number.isFinite(longitude) || !Number.isFinite(latitude)) {
        throw new AppError('Les coordonnées doivent être numériques', 400);
    }

    if ( longitude < -180 || longitude > 180 || latitude < -90 || latitude > 90) {
        throw new AppError('Coordonnées géographiques invalides', 400);
    }

    return await technicienRepository.updatePosition(
        technicienId,
        data.geometry
    );
};


const updateDisponibilite = async (technicienId, data) => {

    if (typeof data.available !== 'boolean') {
        throw new AppError('La disponibilité doit être un booléen',400);
    }

    return await technicienRepository.updateDisponibilite(
        technicienId,
        data.available
    );
};

const getMyIntervention = async (technicienId) => {
    return await technicienRepository.getInterventionEnCours(
        technicienId
    );
};

module.exports = {
    updatePosition,
    updateDisponibilite,
    getPosition,
    getMyIntervention
};
