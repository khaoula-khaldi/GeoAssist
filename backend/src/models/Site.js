const mongoose = require('mongoose');

const siteSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: true,
        trim: true
    },
    adress: {
        type: String,
        required: true,
        trim: true
    },
    secteur: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Sector',
        required: true
    },
    localisation: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'GeoLocation',
        required: true
    },
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Site', siteSchema);