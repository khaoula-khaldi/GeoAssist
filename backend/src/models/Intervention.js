
const mongoose = require('mongoose');

const interventionSchema = new mongoose.Schema({
    titre: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    status: {
        type: String,
        enum: [
            'a_prendre_en_charge',
            'affectee',
            'en_cours',
            'terminee'
        ],
        default: 'a_prendre_en_charge',
        required: true
    },

    dateCreation: {
        type: Date,
        default: Date.now
    },

    dateAffectation: {
        type: Date,
        default: null
    },

    dateDernierChangement: {
        type: Date,
        default: null
    },

    dateCloture: {
        type: Date,
        default: null
    },

    site: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Site',
        required: true
    },

    technicien: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    }

}, { timestamps: true });

module.exports = mongoose.model('Intervention', interventionSchema);
