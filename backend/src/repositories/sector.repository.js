const Sector = require('../models/Sector');

const findActive = () => {
    return Sector.find({ active: true });
};

module.exports = {
    findActive
};