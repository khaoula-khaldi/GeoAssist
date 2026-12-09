const sectorService = require('../services/sector.service');

const getActiveSectors = async (req, res, next) => {
    try {
        const sectors = await sectorService.getActiveSectors();

        return res.status(200).json({
            status: 'success',
            results: sectors.length,
            data: {
                sectors
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getActiveSectors
};