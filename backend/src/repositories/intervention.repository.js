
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


const findById = (interventionId, session = null) => {
    let query = Intervention.findById(interventionId)
        .populate({
            path: 'site',
            populate: [
                { path: 'secteur' },
                { path: 'localisation' }
            ]
        })
        .populate('technicien');

    if (session) {
        query = query.session(session);
    }

    return query;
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


const priseEnCharge = (interventionId, technicienId, session) => {
    return Intervention.findOneAndUpdate(
        {
            _id: interventionId,
            status: 'a_prendre_en_charge',
            technicien: null
        },
        {
            $set: {
                status: 'affectee',
                technicien: technicienId,
                dateAffectation: new Date(),
                dateDernierChangement: new Date()
            }
        },
        {
            new: true,
            runValidators: true,
            session
        }
    );
};

const isWithinRadius = async (interventionId,longitude,latitude,rayonKm,session) => {
    const rayonRadians = rayonKm / 6378.1;

    const result = await Intervention.aggregate([
        {
            $match: {
                _id: new mongoose.Types.ObjectId(interventionId),
                status: 'a_prendre_en_charge',
                technicien: null
            }
        },
        {
            $lookup: {
                from: 'sites',
                localField: 'site',
                foreignField: '_id',
                as: 'site'
            }
        },
        { $unwind: '$site' },
        {
            $lookup: {
                from: 'geolocations',
                localField: 'site.localisation',
                foreignField: '_id',
                as: 'localisation'
            }
        },
        { $unwind: '$localisation' },
        {
            $match: {
                'localisation.geometry': {
                    $geoWithin: {
                        $centerSphere: [
                            [longitude, latitude],
                            rayonRadians
                        ]
                    }
                }
            }
        },
        { $limit: 1 }
    ]).session(session);

    return result.length > 0;
};

const updateStatut = async (interventionId, technicienId, status, session = null) => {
    return await Intervention.findOneAndUpdate(
        {
            _id: interventionId,
            technicien: technicienId,
            status: status === 'en_cours' ? 'affectee' : 'en_cours'
        },
        {
            $set: {
                status,
                dateDernierChangement: new Date(),
                ...(status === 'terminee' && {
                    dateCloture: new Date()
                })
            }
        },
        {
            new: true,
            runValidators: true,
            session
        }
    );
};


const getStatistiquesClient = (clientId, dateDebut, dateFin) => {
    const pipeline = [
        {
            $match: {
                createdAt: {
                    $gte: dateDebut,
                    $lt: dateFin
                }
            }
        },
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
            $group: {
                _id: '$secteur._id',
                secteur: {
                    $first: '$secteur.libelle'
                },
                totalInterventions: {
                    $sum: 1
                },
                interventionsTerminees: {
                    $sum: {
                        $cond: [
                            { $eq: ['$status', 'terminee'] },
                            1,
                            0
                        ]
                    }
                },
                delaiMoyenResolutionHeures: {
                    $avg: {
                        $cond: [
                            { $eq: ['$status', 'terminee'] },
                            {
                                $divide: [
                                    { $subtract: ['$dateCloture', '$createdAt'] },
                                    3600000
                                ]
                            },
                            null
                        ]
                    }
                }
            }
        },
        {
            $project: {
                _id: 0,
                secteur: 1,
                totalInterventions: 1,
                interventionsTerminees: 1,
                delaiMoyenResolutionHeures: {
                    $round: ['$delaiMoyenResolutionHeures', 2]
                }
            }
        },
        {
            $sort: {
                secteur: 1
            }
        }
    ];

    return Intervention.aggregate(pipeline);
};

const findAllByTechnicien = (technicienId, filters = {}) => {
    const pipeline = [
        {
            $match: {
                technicien: new mongoose.Types.ObjectId(technicienId)
            }
        },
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
                from: 'sectors',
                localField: 'site.secteur',
                foreignField: '_id',
                as: 'secteur'
            }
        },
        {
            $unwind: {
                path: '$secteur',
                preserveNullAndEmptyArrays: true
            }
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
                'site.secteur': '$secteur',
                'site.localisation': '$localisation'
            }
        },
        {
            $unset: ['secteur', 'localisation']
        },
        {
            $sort: {
                createdAt: -1
            }
        }
    ];

    if (filters.status) {
        pipeline.push({
            $match: {
                status: filters.status
            }
        });
    }

    return Intervention.aggregate(pipeline);
};
module.exports = {
    existsBySite,
    create,
    findAll,
    findById,
    findNearbyIntervention,
    priseEnCharge,
    isWithinRadius,
    updateStatut,
    getStatistiquesClient,
    findAllByTechnicien
};
