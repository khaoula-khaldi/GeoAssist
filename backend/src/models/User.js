const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ['client', 'technicien'],
        required: true
    },

    available: {
        type: Boolean,
        default: false
    },
    interventionEnCours: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Intervention',
        default: null
    },

    localisation: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'GeoLocation'
    },
    positionUpdatedAt: {
        type: Date,
        default: null
    }
    
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
