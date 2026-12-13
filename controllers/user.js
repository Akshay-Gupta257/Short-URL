const c4 = require('uuid');//controllers me uuid ko require krenge 

const User = require('../models/user');
const { setUser } = require('../services/auth');


async function handleUserSignup(req, res) {
    const { name, password, email } = req.body;
    await User.create({
        name,
        email,
        password,
    });
    return res.redirect("/");
}


async function handleUserLogin(req, res) {

    console.log("LOGIN ROUTE HIT");
    console.log("Form data:", req.body);
    
    const { email, password } = req.body;

    if (!email || !password) {
        return res.render("login", {
            error: "Valid Email and password are required"
        });
    }

    const user = await User.findOne({ email, password });

    if (!user) {
        return res.render("login", {
            error: "Invalid email or password"
        });
    }

    console.log("User logged in:", user);
    const sessionId = c4.v4(); // Generate a unique session ID
    const token = setUser(user);//token lunga 
     res.cookie("uid", token);
    return res.redirect("/");
}



module.exports = {
    handleUserSignup,
    handleUserLogin,
}; 



