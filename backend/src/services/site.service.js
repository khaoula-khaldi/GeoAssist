const siteRepository = require('../repositories/site.repository');
const sectorRepository = require('../repositories/sector.repository');
const interventionRepository = require('../repositories/intervention.repository');
const AppError = require('../utils/AppError');

const getMySites = (clientId) => {
    return siteRepository.findByClient(clientId);
};


const updateSite = async (siteId, clientId, data) => {

    const site = await siteRepository.findByIdAndClient(siteId,clientId);

    if (!site) throw new AppError('Site introuvable', 404);

    const updateData = {};

    if (data.nom !== undefined) {
        updateData.nom = data.nom;
    }

    if (data.adress !== undefined) {
        updateData.adress = data.adress;
    }
    if (data.secteur !== undefined) {
        const sector = await sectorRepository.findActiveById(data.secteur);

        if (!sector) {
            throw new AppError('Secteur introuvable ou inactif', 404);
        }

        updateData.secteur = data.secteur;
    }

    if (data.localisation !== undefined) {

        const intervention = await interventionRepository.existsBySite(siteId);

        if (intervention) {
            throw new AppError(
                'Impossible de modifier la localisation : une intervention est encore active pour ce site',
                400
            );
        }
    }

    const updatedSite = await siteRepository.updateSite(siteId,clientId,updateData);

    return updatedSite;
};

const getSiteById = async (siteId, clientId) => {
    const site = await siteRepository.findByIdAndClient(siteId, clientId);
    if (!site) {
        throw new AppError('Site introuvable', 404);
    }
    return site;
};

const createSite = async (clientId, data) => {

    const sector = await sectorRepository.findActiveById(data.secteur);

    if (!sector) {
        throw new AppError('Secteur introuvable ou inactif', 404);
    }
    const location = await siteRepository.createLocation(data.coordinates);

    const site = await siteRepository.createSite({
        nom: data.nom,
        adress: data.adress,
        secteur: data.secteur,
        localisation: location._id,
        client: clientId
    });

    return site;
};

module.exports = {
    getMySites,
    updateSite,
    getSiteById,
    createSite
};