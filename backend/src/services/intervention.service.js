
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

const priseEnCharge = async (technicienId, interventionId, rayon) => {

    const rayonKm = Number(rayon);

    if (!Number.isFinite(rayonKm) || rayonKm < 0.1 || rayonKm > 50) {
        throw new AppError('Rayon invalide (0.1 - 50 km)', 400);
    }

    if (!mongoose.Types.ObjectId.isValid(interventionId)) {
        throw new AppError('ID intervention invalide', 400);
    }

    const session = await mongoose.startSession();

    try {
        const technicien = await technicienRepository.getPosition(technicienId,session);
        if (!technicien) {
            throw new AppError('Technicien introuvable', 404);
        }
        session.startTransaction();

        const intervention = await interventionRepository.findById(interventionId,session);
        if (!intervention) {
            throw new AppError('Intervention introuvable', 404);
        }

        if (intervention.status !== 'a_prendre_en_charge' ||intervention.technicien) {
            throw new AppError('Intervention déjà prise en charge', 409);
        }
        if (!technicien.available || technicien.interventionEnCours) {
            throw new AppError('Technicien non disponible', 409);
        }
        if (!technicien.localisation) {
            throw new AppError('Position du technicien introuvable', 404);
        }

        const [longitude, latitude] =technicien.localisation.geometry.coordinates;
        const isNearby = await interventionRepository.isWithinRadius(interventionId,longitude,latitude,rayonKm,session);
        if (!isNearby) {
            throw new AppError('Intervention indisponible ou hors du rayon sélectionné',409);
        }

        const reservation = await technicienRepository.reserverIntervention(technicienId,interventionId,session);
        if (!reservation) {
            throw new AppError('Technicien déjà occupé', 409);
        }
        const interventionAffectee =await interventionRepository.priseEnCharge(interventionId,technicienId,session);
        if (!interventionAffectee) {
            throw new AppError('Intervention déjà prise en charge', 409);
        }

        await session.commitTransaction();

        return interventionAffectee;

    } catch (error) {
        if (session.inTransaction()) {
            await session.abortTransaction();
        }

        throw error;

    } finally {
        await session.endSession();
    }
};

const modifierStatut = async (technicienId, interventionId, newStatus) => {
    if (!['en_cours', 'terminee'].includes(newStatus)) {
        throw new AppError('Statut invalide', 400);
    }

    const session = await mongoose.startSession();

    try {
        session.startTransaction();

        const intervention = await interventionRepository.updateStatut(
            interventionId,
            technicienId,
            newStatus,
            session
        );

        if (!intervention) {
            throw new AppError( 'Intervention introuvable ou transition de statut invalide', 409
            );
        }

        if (newStatus === 'terminee') {
            const technicien = await technicienRepository.libererTechnicien( technicienId, interventionId, session
            );

            if (!technicien) { throw new AppError('Impossible de libérer le technicien',409 );
            }
        }

        await session.commitTransaction();

        return intervention;

    } catch (error) {
        await session.abortTransaction();
        throw error;
    } finally {
        await session.endSession();
    }
};


const getStatistiquesClient = async (clientId, filters = {}) => {
    if (!mongoose.Types.ObjectId.isValid(clientId)) {
        throw new AppError('ID client invalide', 400);
    }

    const { dateDebut, dateFin } = filters;

    if (!dateDebut || !dateFin) {
        throw new AppError('La date de début et la date de fin sont obligatoires', 400);
    }

    const debut = new Date(dateDebut);
    const fin = new Date(dateFin);

    if (Number.isNaN(debut.getTime()) || Number.isNaN(fin.getTime())) {
        throw new AppError('Format de date invalide', 400);
    }

    if (debut >= fin) {
        throw new AppError('La date de début doit être antérieure à la date de fin', 400);
    }

    return await interventionRepository.getStatistiquesClient(
        clientId,
        debut,
        fin
    );
};

const getMesInterventions = async (technicienId, filters = {}) => {
    if (!mongoose.Types.ObjectId.isValid(technicienId)) {
        throw new AppError('ID technicien invalide', 400);
    }

    if (filters.status) {
        const statusExiste = [
            'affectee',
            'en_cours',
            'terminee'
        ].includes(filters.status);

        if (!statusExiste) {
            throw new AppError('Statut invalide', 400);
        }
    }

    return await interventionRepository.findAllByTechnicien(
        technicienId,
        filters
    );
};

module.exports = {
    createIntervention,
    getInterventions,
    getInterventionById,
    findNearbyIntervention,
    priseEnCharge,
    modifierStatut,
    getStatistiquesClient,
    getMesInterventions
};
