const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
  shortId: {
    type: String,
    required: true,
    unique: true    
  },
    originalUrl: {
        type: String,
        required: true,
    },
    totalClicks: {
        type: Number,
        default: 0,
    },
    visitHistory: [{
        timestamp: {type: Number}
    }],//Visit history basically array of objects with timestamp of visit

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
    },//crated by me mai ek id dunga aur ye id jo hai user ko refrence kregi 
},
{timestamps: true}
);

const URL = mongoose.model('URL', urlSchema,);
module.exports = URL;

