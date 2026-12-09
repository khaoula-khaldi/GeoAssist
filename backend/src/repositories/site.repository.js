const Site = require('../models/Site');

const findByClient = (clientId) => {
    return Site.find({ client: clientId });
};

module.exports = {
    findByClient
};