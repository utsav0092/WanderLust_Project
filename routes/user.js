const express = require('express');
const router = express.Router();
const User = require('../models/user.js');
const wrapAsync = require('../utils/wrapAsync');

router.get('/signup', (req, res) => {
    // res.send("User Signup Route");
    res.render('users/signup.ejs');
});

router.post('/signup', wrapAsync(async (req, res) => {
    try {
        let { email, username, password } = req.body;
        const newUser = new User({ email, username });
        let registeredUser = await User.register(newUser, password);
        console.log(registeredUser);
        req.flash('success', 'Welcome to WonderLust!');
        res.redirect('/listings');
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

router.post('/login', passport.authenticate('local',
    {
        failureRedirect: '/login',
        failureFlash: true
    }), async (req, res) => {
        res.send('welcome back!');
    });

module.exports = router;