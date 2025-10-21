const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/ExpressError.js');
const { listingSchema } = require('../schema.js');
// const Listing = require('../models/listing.js');
const { isLoggedIn, isOwner } = require('../middleware.js');
const listingscontroller = require('../controllers/listings.js'); // Importing the controllers

const multer = require('multer'); // Import multer for handling file uploads for formats like multipart/form-data in forms
const uploads = multer({ dest: 'uploads/' }); // Configure multer to save files to 'uploads/' directory

// router.get('/', (req, res) => {
//     res.send("Hello To Home Page");
// });

// Schema validation using middleware
const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    // console.log(error);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }

};

//-------------------------------------------------------------------------

router.route("/")
    .get(wrapAsync(listingscontroller.index)) // Replaced with controller function
    // .post(
    //     isLoggedIn,
    //     validateListing,
    //     wrapAsync(listingscontroller.createListing) // Replaced with controller function
    // );
    .post(uploads.single('listing[img]'), (req, res) => {
        // res.send(req.body);
        res.send(req.file); // To see the uploaded file details
    });

//-------------------------------------------------------------------------

// Create : New and Create Ruote
// GET /Listings/new - to form
router.get('/new', isLoggedIn, listingscontroller.newListingForm); // Replaced with controller function

// POST /listings
// router.post('/',
//     isLoggedIn,
//     validateListing,
//     wrapAsync(listingscontroller.createListing) // Replaced with controller function
// );

//-------------------------------------------------------------------------

router.route("/:id")
    .get(wrapAsync(listingscontroller.showListings)) // Replaced with controller function
    .put(isLoggedIn, isOwner, validateListing, wrapAsync(listingscontroller.updateListing)) // Replaced with controller function
    .delete(isLoggedIn, isOwner, wrapAsync(listingscontroller.deleteListing)); // Replaced with controller function

//-------------------------------------------------------------------------

// Crude Operation / Routing

// GET /listings - all listings Index route
// router.get('/', wrapAsync(listingscontroller.index)); // Replaced with controller function

//-------------------------------------------------------------------------

// GET /listings/:id - Read show route
// router.get('/:id', wrapAsync(listingscontroller.showListings)); // Replaced with controller function

//-------------------------------------------------------------------------

// GET /listings/:id/edit -> edit form
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingscontroller.renderEditForm)); // Replaced with controller function

// Update route
// router.put('/:id', isLoggedIn, isOwner, validateListing, wrapAsync(listingscontroller.updateListing)); // Replaced with controller function

//-------------------------------------------------------------------------

// DELETE //listings/:id
// router.delete('/:id', isLoggedIn, isOwner, wrapAsync(listingscontroller.deleteListing)); // Replaced with controller function

//-------------------------------------------------------------------------

module.exports = router;

//-------------------------------------------------------------------------