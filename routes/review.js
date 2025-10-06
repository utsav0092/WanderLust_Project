const express = require('express');
const router = express.Router({ mergeParams: true }); // to access :id from app.js
// const Listing = require('../models/listing.js');
// const Review = require('../models/review.js');
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/ExpressError.js');
const { reviewSchema } = require('../schema.js');
const { isLoggedIn, isAuthor } = require('../middleware.js');

const reviewscontroller = require('../controllers/reviews.js'); // Importing the controllers

// Validation middleware for reviews
const validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    // console.log(error);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

// Review Routes

//POST /listings/:id/reviews
router.post("/", isLoggedIn, validateReview, wrapAsync(reviewscontroller.createReview)); // Replaced with controller function   

//-------------------------------------------------------------------------

// Review Delete Route
// DELETE /listings/:id/reviews/:reviewId
router.delete("/:reviewId", isLoggedIn, isAuthor, wrapAsync(reviewscontroller.deleteReview)); // Replaced with controller function

//-------------------------------------------------------------------------

module.exports = router;