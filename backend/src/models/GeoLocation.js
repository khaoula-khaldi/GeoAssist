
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
                validator: (coordinates) => {
                    const [longitude, latitude] = coordinates;

                    return (
                        coordinates.length === 2 &&
                        longitude >= -180 &&
                        longitude <= 180 &&
                        latitude >= -90 &&
                        latitude <= 90
                    );
                },
                message: 'Coordonnées GeoJSON invalides'
            }
        }
    }
});

geoLocationSchema.index({ geometry: '2dsphere' });

module.exports = mongoose.model('GeoLocation', geoLocationSchema);
