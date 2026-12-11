
const User = require('../models/User');
const GeoLocation = require('../models/GeoLocation');

const updatePosition = async (technicienId, position) => {
    const localisation = await GeoLocation.create({geometry: position});

    return User.findOneAndUpdate(
        {_id: technicienId,role: 'technicien'},
        {
            $set: {
                localisation: localisation._id,
                positionUpdatedAt: new Date()
            }
        },
        {new: true}
    ).populate('localisation');
};


const getPosition = (technicienId, session = null) => {
    let query = User.findOne({
        _id: technicienId,
        role: 'technicien'
    }).populate('localisation');

    if (session) {
        query = query.session(session);
    }

    return query;
};
const updateDisponibilite = (technicienId, available) => {
    return User.findOneAndUpdate(
        {_id: technicienId,role: 'technicien'},
        {
            $set: {
                available
            }
        },
        {
            new: true,
            runValidators: true
        }
    );
};


const reserverIntervention = (technicienId, interventionId, session) => {
    return User.findOneAndUpdate(
        {
            _id: technicienId,
            role: 'technicien',
            available: true,
            interventionEnCours: null
        },
        {
            $set: {
                available: false,
                interventionEnCours: interventionId
            }
        },
        {
            new: true,
            session
        }
    );
};

const getInterventionEnCours = async (technicienId) => {
    const technicien = await User.findOne({
        _id: technicienId,
        role: 'technicien'
    }).populate({
        path: 'interventionEnCours',
        populate: {
            path: 'site',
            populate: [
                { path: 'secteur' },
                { path: 'localisation' }
            ]
        }
    });

    return technicien?.interventionEnCours || null;
};

const libererTechnicien = async (technicienId, interventionId, session) => {
    return await User.findOneAndUpdate(
        {
            _id: technicienId,
            interventionEnCours: interventionId
        },
        {
            $set: {
                available: true,
                interventionEnCours: null
            }
        },
        {
            new: true,
            runValidators: true,
            session
        }
    );
};

module.exports = {
    updatePosition,
    updateDisponibilite,
    getPosition,
    reserverIntervention,
    getInterventionEnCours,
    libererTechnicien
};
