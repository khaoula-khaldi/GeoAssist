const Intervention = require('../models/Intervention');

const existsBySite = (siteId) => {
    return Intervention.exists({
        site: siteId,
        status: {
            $in: [
                'a_prendre_en_charge',
                'affectee',
                'en_cours'
            ]
        }
    });
};
const create = (data) => {
    return Intervention.create(data);
};
module.exports = {
    existsBySite,
    create
};