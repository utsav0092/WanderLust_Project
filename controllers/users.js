const User = require('../models/user.js');

// Route for rendering signup form in controllers/users.js
module.exports.signGet = (req, res) => {
    // res.send("User Signup Route");
    res.render('users/signup.ejs');
};

// Route for handling user signup in controllers/users.js
module.exports.signupPost = async (req, res, next) => {
    try {
        let { email, username, password } = req.body;
        const newUser = new User({ email, username });
        let registeredUser = await User.register(newUser, password);
        console.log(registeredUser);

        // Automatically log in the user after successful signup
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash('success', 'Welcome to Wanderlust!');
            res.redirect('/listings');
        });
    } catch (error) {
        console.error(error);
        req.flash('error', 'A user with the given username or email already exists.');
        res.redirect('/signup');
    }
};
//-------------------------------------------------------------------------

// Route for rendering login form in controllers/users.js
module.exports.loginGet = (req, res) => {
    // res.send("User Login Route");
    res.render('users/login.ejs');
};

// Route for handling user login in controllers/users.js
module.exports.loginPost = async (req, res, next) => {
    try {
        // console.log("=== LOGIN SUCCESS ===");
        // console.log("Logged in user:", req.user);
        // console.log("Session ID:", req.sessionID);
        // console.log("====================");

        req.flash('success', 'Welcome back to Wanderlust!');
        // res.redirect('/listings');
        const redirectUrl = (res.locals && res.locals.redirectUrl) ? res.locals.redirectUrl : '/listings';
        res.redirect(redirectUrl); // Redirect to the originally requested URL or /listings.
    } catch (error) {
        console.error('Login error:', error);
        req.flash('error', 'An error occurred during login');
        res.redirect('/login');
    }
};

//-------------------------------------------------------------------------

// Route for handling user logout in controllers/users.js
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash('success', 'You have logged out successfully.');
        res.redirect('/listings');
    });
};

//-------------------------------------------------------------------------