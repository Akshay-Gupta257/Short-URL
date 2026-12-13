//const sessionIdToUserMap = new Map();
require("dotenv").config;
const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET;

function setUser(user) {
//    return jwt.sign(user, secret)
// }
 return jwt.sign({
    _id: user._id,
    email: user.email
}, secret);
}

function getUser(token) {
    if (!token) return null;

    try {
        return jwt.verify(token, secret);
    } catch (error) {
        console.log("JWT Error:", error.message);
        return null;
    }
}

module.exports = {
    setUser,
    getUser
};//
    