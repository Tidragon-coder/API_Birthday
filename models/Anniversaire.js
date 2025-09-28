const mongoose = require('mongoose');
const birthdaySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true,
        unique: false
    },
    date: {
        type: Date,
        required: true,
        unique: false
    },

}, { timestamps: true });

module.exports = mongoose.model('Anniversaire', birthdaySchema);