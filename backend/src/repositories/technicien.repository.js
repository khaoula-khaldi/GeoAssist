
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


const getPosition = (technicienId) => {
    return User.findOne({
        _id: technicienId,
        role: 'technicien'
    }).populate('localisation');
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

module.exports = {
    updatePosition,
    updateDisponibilite,
    getPosition
};
