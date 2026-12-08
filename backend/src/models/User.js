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

    location: {
        type: {
            type: String,
            enum: ['Point']
        },
        coordinates: {
            type: [Number]
        }
    },

    locationUpdatedAt: {
        type: Date
    }

}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
