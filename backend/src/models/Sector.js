const mongoose = require('mongoose');

const sectorSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true,
        unique: true
    },
    libelle: {
        type: String,
        required: true,
        trim: true
    },
    active: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Sector', sectorSchema);