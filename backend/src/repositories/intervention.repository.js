
const mongoose = require('mongoose');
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

const findAll = (clientId, filters = {}) => {
    const pipeline = [
        {
            $lookup: {
                from: 'sites',
                localField: 'site',
                foreignField: '_id',
                as: 'site'
            }
        },
        {
            $unwind: '$site'
        },
        {
            $match: {
                'site.client': new mongoose.Types.ObjectId(clientId)
            }
        }
    ];

    const match = {};

    if (filters.status) {
        match.status = filters.status;
    }

    if (filters.secteur) {
        match['site.secteur'] = new mongoose.Types.ObjectId(filters.secteur);
    }

    if (Object.keys(match).length > 0) {
        pipeline.push({
            $match: match
        });
    }

    return Intervention.aggregate(pipeline);
};

const findById = (interventionId) => {
    return Intervention.findById(interventionId)
        .populate({
            path: 'site',
            populate: [
                { path: 'secteur' },
                { path: 'localisation' }
            ]
        })
        .populate('technicien');
};

module.exports = {
    existsBySite,
    create,
    findAll,
    findById
};
