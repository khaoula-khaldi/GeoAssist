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

module.exports = {
    getMySites
};