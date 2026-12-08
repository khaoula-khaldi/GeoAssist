
const mongoose = require('mongoose');

const geoLocationSchema = new mongoose.Schema({
    geometry: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point',
            required: true
        },
        coordinates: {
            type: [Number],
            required: true,
            validate: {
                validator: coordinates => coordinates.length === 2,
                message: 'Les coordonnées doivent contenir longitude et latitude'
            }
        }
    }
});

geoLocationSchema.index({ geometry: '2dsphere' });

module.exports = mongoose.model('GeoLocation', geoLocationSchema);
