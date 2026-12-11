
const mongoose = require('mongoose');
const Intervention = require('../models/Intervention');
const GeoLocation = require('../models/GeoLocation');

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
            $lookup: {
                from: 'geolocations',
                localField: 'site.localisation',
                foreignField: '_id',
                as: 'localisation'
            }
        },
        {
            $unwind: {
                path: '$localisation',
                preserveNullAndEmptyArrays: true
            }
        },
        {
            $set: {
                'site.localisation': '$localisation'
            }
        },
        {
            $unset: 'localisation'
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
        pipeline.push({ $match: match });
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
const findNearbyIntervention = (longitude, latitude, rayonMetres) => {

    const pipeline = [
        {
            $geoNear: {
                near: {
                    type: 'Point',
                    coordinates: [longitude, latitude]
                },
                key: 'geometry',
                distanceField: 'distance',
                maxDistance: rayonMetres,
                spherical: true
            }
        },

        {
            $lookup: {
                from: 'sites',
                localField: '_id',
                foreignField: 'localisation',
                as: 'site'
            }
        },
        {
            $unwind: '$site'
        },

        {
            $lookup: {
                from: 'interventions',
                localField: 'site._id',
                foreignField: 'site',
                as: 'intervention'
            }
        },
        {
            $unwind: '$intervention'
        },

        {
            $match: {
                'intervention.status': {
                    $nin: ['affectee', 'en_cours', 'terminee']
                }
            }
        },

        {
            $lookup: {
                from: 'sectors',
                localField: 'site.secteur',
                foreignField: '_id',
                as: 'secteur'
            }
        },
        {
            $unwind: '$secteur'
        },

        {
            $project: {
                _id: 0,
                id: '$intervention._id',
                titre: '$intervention.titre',
                site: '$site.nom',
                secteur: '$secteur.libelle',

                distance: {
                    $divide: ['$distance', 1000]
                },

                coordonnees: '$geometry.coordinates'
            }
        },

        {
            $sort: {
                distance: 1
            }
        },

        {
            $limit: 5
        }
    ];

    return GeoLocation.aggregate(pipeline);
};



module.exports = {
    existsBySite,
    create,
    findAll,
    findById,
    findNearbyIntervention
};
