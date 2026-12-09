
const interventionRepository = require('../repositories/intervention.repository');
const siteRepository = require('../repositories/site.repository');
const sectorRepository = require('../repositories/sector.repository');
const AppError = require('../utils/AppError');

const createIntervention = async (clientId, data) => {

    const site = await siteRepository.findByIdAndClient(
        data.site,
        clientId
    );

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

module.exports = {
    createIntervention
};
