require("dotenv").config();
const express = require('express');
const connectDB = require('./connect');
const URL = require('./models/url');
const cookieParser = require('cookie-parser');

const{ restrictToLoggedInUsersOnly,checkAuth } = require('./middlewares/auth');

const urlRoute = require('./routes/url');
const staticRoute = require('./routes/staticrouter');
const userRoute = require('./routes/user');


const path = require('path')//ejs ke lie path module ka use krna ana chahie 
const app = express();
const port = process.env.PORT;

connectDB('mongodb://localhost:27017/shortURL')
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.log('Failed to connect to MongoDB', err));

    app.set("view engine", "ejs");//hme ejs view engine set krdiya
    app.set('views', path.resolve("./views"))//views home me pade hai
    app.use(cookieParser());//cookie parser ko upr

    app.use(express.json());
    app.use(express.urlencoded({ extended: false }));//form data ko parse krne ke liye
   
   

    app.get("/test", async (req, res) => {
        const allUrls = await URL.find({});
        return res.render('home', { urls: allUrls });
    });

app.use("/url",restrictToLoggedInUsersOnly, urlRoute);
app.use("/",checkAuth,staticRoute);
app.use("/user",userRoute);
app.get('/url/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({ shortId }, {$push: { visitHistory: { timestamp: Date.now() } }});

    res.redirect(entry.originalUrl);
});


app.listen(process.env.PORT, () => {
    console.log("Server started" , port);
});