const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware.js");

const userController = require("../controller/user.js");



router.route("/signup")
.get( // simply route for signup page..
    userController.showSignup
)
.post( // route for actually signup using databse..
     userController.signUp
);


router.route("/login")
.get( //simply route for login page..
    userController.showLogin
    
)
.post( //route for actually LogIn (logic) using databse..
    saveRedirectUrl,
    passport.authenticate("local", 
    {
     failureRedirect : "/login",
     failureFlash : true
    }),
    userController.login
)



// route for actually Logout (logic)
router.get("/logout", userController.logout)

module.exports = router;