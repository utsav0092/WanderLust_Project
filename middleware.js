module.exports.isLoggedIn = (req, res, next) => { 
    if (!req.isAuthenticated()) { // Provided by passport
        req.flash('error', 'You must be logged in first!');
        return res.redirect('/login');
    }
    next();
};