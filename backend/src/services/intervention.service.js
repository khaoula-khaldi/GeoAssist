
const interventionRepository = require('../repositories/intervention.repository');
const siteRepository = require('../repositories/site.repository');
const sectorRepository = require('../repositories/sector.repository');
const technicienRepository = require('../repositories/technicien.repository');
const AppError = require('../utils/AppError');
const mongoose = require('mongoose');

const createIntervention = async (clientId, data) => {

    const site = await siteRepository.findByIdAndClient(data.site,clientId);

    if (!site) {
        throw new AppError('Site introuvable', 404);
    }

    const sector = await sectorRepository.findActiveById(site.secteur);

    if (!sector) {
        throw new AppError('Secteur introuvable ou inactif', 400);
    }

    const intervention = await interventionRepository.create({
        titre: data.titre,
        description: data.description,
        site: site._id
    });

    return intervention;
};

const getInterventions = async (clientId, filters = {}) => {

    if (filters.status) {
        const statusExiste = [
            'a_prendre_en_charge',
            'affectee',
            'en_cours',
            'terminee'
        ].includes(filters.status);

        if (!statusExiste) {
            throw new AppError('Statut invalide', 400);
        }
    }

    if (filters.secteur) {
        if (!mongoose.Types.ObjectId.isValid(filters.secteur)) {
            throw new AppError('ID du secteur invalide', 400);
        }
    }

    return await interventionRepository.findAll(clientId, filters);
};

const getInterventionById = async (clientId, interventionId) => {

    if (!mongoose.Types.ObjectId.isValid(interventionId)) {
        throw new AppError('ID intervention invalide', 400);
    }

    const intervention = await interventionRepository.findById(interventionId);

    if (!intervention) {
        throw new AppError('Intervention introuvable', 404);
    }

    if (!intervention.site || !intervention.site.client) {
        throw new AppError('Site introuvable', 404);
    }

    if (intervention.site.client.toString() !== clientId.toString()) {
        throw new AppError('Accès refusé', 403);
    }

    return intervention;
};

const findNearbyIntervention = async (technicienId, rayon) => {

    const positionTech = await technicienRepository.getPosition(technicienId);

    if (!positionTech || !positionTech.localisation) {
        throw new AppError('Position du technicien introuvable', 404);
    }
    const [longitude, latitude] =positionTech.localisation.geometry.coordinates;

    const rayonKm = Number(rayon);

    if (!Number.isFinite(rayonKm) || rayonKm < 0.1 || rayonKm > 50) {
        throw new AppError('Rayon invalide (0.1 - 50 km)', 400);
    }
    const rayonMetres = rayonKm * 1000;
    return interventionRepository.findNearbyIntervention(
        longitude,
        latitude,
        rayonMetres
    );
};

module.exports = {
    createIntervention,
    getInterventions,
    getInterventionById,
    findNearbyIntervention
};
