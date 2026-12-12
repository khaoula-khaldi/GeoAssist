const siteService = require('../services/site.service');

const getMySites = async (req, res, next) => {
    try {
        const clientId = req.user.id;

        const sites = await siteService.getMySites(clientId);

        return res.status(200).json({
            status: 'success',
            results: sites.length,
            data: {
                sites
            }
        });
    } catch (error) {
        next(error);
    }
};

const updateSite = async (req, res, next) => {
    try {
        const updatedSite = await siteService.updateSite( req.params.id, req.user.id, req.body);
        return res.status(200).json({
            status: 'success',
            message: 'Site modifié avec succès',
            data: updatedSite
        });
    } catch (error) {
        next(error);
    }
};

const getSiteById = async (req, res, next) => {
    try {
        const site = await siteService.getSiteById(
            req.params.id,
            req.user.id
        );

        return res.status(200).json({
            status: 'success',
            data: { site }
        });
    } catch (error) {
        next(error);
    }
};

const createSite = async (req, res, next) => {
    try {
        const site = await siteService.createSite(req.user.id,req.body);
        return res.status(201).json({
            status: 'success',
            message: 'Site créé avec succès',
            data: { site }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getMySites,
    updateSite,
    getSiteById,
    createSite
};


