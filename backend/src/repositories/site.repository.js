const Site = require('../models/Site');

const findByClient = (clientId) => {
    return Site.find({ client: clientId })
        .populate('secteur')
        .populate('localisation');
};
const findByIdAndClient = (siteId, clientId) => {
    return Site.findOne({
        _id: siteId,
        client: clientId
    })
    .populate('secteur')
    .populate('localisation');
};

const updateSite = (siteId, clientId, data) => {
    return Site.findOneAndUpdate(
        {_id: siteId,client: clientId},
        data,
        {new: true,runValidators: true}
    );
};

module.exports = {
    findByClient,
    findByIdAndClient,
    updateSite
};