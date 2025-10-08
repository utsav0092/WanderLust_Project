const express = require('express');
const router = express.Router();
// const User = require('../models/user.js');
const wrapAsync = require('../utils/wrapAsync');
const passport = require('passport');
const { saveRedirectUrl } = require('../middleware.js');

const userControllers = require('../controllers/users.js');

//------------------------------------------------------------------------

router.route('/signup')
    .get(userControllers.signGet) // Using controller function
    .post(wrapAsync(userControllers.signupPost)); // Using controller function

// router.get('/signup', userControllers.signGet); // Using controller function

// router.post('/signup', wrapAsync(userControllers.signupPost)); // Using controller function

//-------------------------------------------------------------------------

router.route('/login')
    .get(userControllers.loginGet) // Using controller function
    .post(saveRedirectUrl, passport.authenticate('local',
        {
            failureRedirect: '/login',
            failureFlash: true
        }), userControllers.loginPost); // Using controller function

// router.get('/login', userControllers.loginGet); // Using controller function

// router.post('/login', saveRedirectUrl, passport.authenticate('local',
//     {
//         failureRedirect: '/login',
//         failureFlash: true
//     }), userControllers.loginPost); // Using controller function

//-------------------------------------------------------------------------
router.get('/logout', userControllers.logout); // Using controller function

//-------------------------------------------------------------------------

module.exports = router; 