const express = require('express');
const router = express.Router();
const User = require('../models/user.js');
const wrapAsync = require('../utils/wrapAsync');
const passport = require('passport');
const { saveRedirectUrl } = require('../middleware.js');

router.get('/signup', (req, res) => {
    // res.send("User Signup Route");
    res.render('users/signup.ejs');
});

router.post('/signup', wrapAsync(async (req, res, next) => {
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
            req.flash('success', 'Welcome to WonderLust!');
            res.redirect('/listings');
        });
    } catch (error) {
        console.error(error);
        req.flash('error', 'A user with the given username or email already exists.');
        res.redirect('/signup');
    }
}));

router.get('/login', (req, res) => {
    // res.send("User Login Route");
    res.render('users/login.ejs');
});

router.post('/login', saveRedirectUrl, passport.authenticate('local',
    {
        failureRedirect: '/login',
        failureFlash: true
    }), async (req, res) => {
        // console.log("=== LOGIN SUCCESS ===");
        // console.log("Logged in user:", req.user);
        // console.log("Session ID:", req.sessionID);
        // console.log("====================");

        req.flash('success', 'Welcome back to WonderLust!');
        // res.redirect('/listings');
        res.redirect(res.locals.redirectUrl || '/listings'); // Redirect to the originally requested URL or /listings.
    });

router.get('/logout', (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash('success', 'You have logged out successfully.');
        res.redirect('/listings');
    });
});

module.exports = router; 