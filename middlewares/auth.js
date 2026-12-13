const { TokenExpiredError, JsonWebTokenError } = require("jsonwebtoken");
const { getUser } = require("../services/auth");

function restrictToLoggedInUsersOnly(req, res, next) {

    const userUid = req.cookies?.uid;

    console.log("1. Cookie UID:", userUid);

    if (!userUid) {
        console.log("Cookie missing!");
        return res.redirect("/login");
    }

    const user = getUser(userUid);

    console.log("2. Retrieved user:", user);

    if (!user) {
        console.log("Session not found in Map!");
        return res.redirect("/login");
    }

    console.log("3. Authentication successful!");

    req.user = user;

    next();
}

    async  function checkAuth(req , res , next){
          const token = req.cookies?.uid;


    const user = getUser(token);

    console.log("2. Retrieved user:", user);

    req.user = user;

    next();
    }


module.exports = {
    restrictToLoggedInUsersOnly,
    checkAuth,
};