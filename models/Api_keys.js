const mongoose = require('mongoose');
const ApiKeySchema = new mongoose.Schema({
    user_name: {
        type: String,
        required: true,
        unique: true
    },
    api_key: {
        type: String,
        required: true,
        unique: true
    },
    nb_request: {
        type: Number,
        required: false,
        unique: false,
        default: 0
    },
    last_used: {
        type: Date,
        required: true,
        unique: false,
        default: Date.now
    },

}, { timestamps: true });

module.exports = mongoose.model('API_KEY', ApiKeySchema);