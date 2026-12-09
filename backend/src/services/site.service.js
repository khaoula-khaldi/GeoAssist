const siteRepository = require('../repositories/site.repository');

const getMySites = (clientId) => {
    return siteRepository.findByClient(clientId);
};

module.exports = {
    getMySites
};