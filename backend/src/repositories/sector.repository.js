const Sector = require('../models/Sector');

const findActive = () => {
    return Sector.find({ active: true });
};
const findActiveById = (sectorId) => {
    return Sector.findOne({
        _id: sectorId,
        active: true
    });
};

module.exports = {
    findActive,
    findActiveById
};