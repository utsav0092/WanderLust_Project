const express = require('express');
const router = express.Router();

router.get('/signup', (req, res) => {
    // res.send("User Signup Route");
    res.render('users/signup.ejs');
});

module.exports = router;