const User = require("../models/user.js");

// simply route for signup page..
module.exports.showSignup = (req, res) => {
    res.render("users/signup.ejs");
};


// route for actually signup using databse..
module.exports.signUp = async (req, res) => {
    try {
        let {username , email, password} = req.body;
        const newUser = new User({email, username});
        let registeredUser = await User.register(newUser, password);
        console.log(registeredUser);
        req.login(registeredUser, (err) => {
            if(err){
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust!")
            res.redirect("/listings");
        })
    } catch (error) {
        req.flash("error", error.message);
        res.redirect("/signup");
    }
}


// simply route for signup page..
module.exports.showLogin = (req, res) => {
    res.render("users/login.ejs");
}

// route for actually LogIn (logic) using databse..
module.exports.login = async (req, res) => { 
    req.flash("success", `Welcome Back ${req.user.username}😉 !!!`);
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
}

// route for actually Logout (logic)
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if(err){
           next(err);
        }
        req.flash("success", "You logged out!")
        res.redirect("/listings");
    })
}