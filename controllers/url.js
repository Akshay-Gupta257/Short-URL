const shortid = require('shortid');
const URL = require('../models/url');

async function handleGenerateNewShortURL(req, res) {
    const {url} = req.body;
    if(!url) return res.status(400).json({error: 'Url is required'});
    const shortID = shortid();

    await URL.create({
        shortId: shortID,
        originalUrl: url,
        visitHistory: [],
        createdBy: req.user._id,//auth.js ke middleware se lia 
    }); //create in database 

    return res.render('home', {Id: shortID});
}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });
    return res.json({ visitHistory: result.visitHistory.length, 
        analytics: result.visitHistory,
     });
    }
module.exports = {
    handleGenerateNewShortURL,
    handleGetAnalytics,
};
