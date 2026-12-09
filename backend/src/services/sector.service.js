const sectorRepository = require('../repositories/sector.repository');

const getActiveSectors = () => {
    return sectorRepository.findActive();
};

module.exports = {
    getActiveSectors
};