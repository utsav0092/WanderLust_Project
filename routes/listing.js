const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/ExpressError.js');
const { listingSchema } = require('../schema.js');
// const Listing = require('../models/listing.js');
const { isLoggedIn, isOwner } = require('../middleware.js');
const listingscontroller = require('../controllers/listings.js'); // Importing the controllers

// File upload handling
const multer = require('multer')
const { storage } = require("../cloudconfig.js"); // Importing the Cloudinary storage configuration
const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        console.log("=== MULTER FILE FILTER ===");
        console.log("File received:", file);
        console.log("==========================");
        cb(null, true);
    }
});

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
    .post(
        isLoggedIn,
        upload.single("listing[img]"),
        validateListing,
        wrapAsync(listingscontroller.createListing) // Replaced with controller function
        // ,
        // (req, res) => {
        //     console.log("=== UPLOAD TEST ===");
        //     console.log("req.file:", req.file);
        //     console.log("===================");

            // if (req.file) {
            //     res.send({
            //         success: true,
            //         message: "File uploaded to Cloudinary!",
            //         cloudinaryUrl: req.file.path,
            //         filename: req.file.filename,
            //         originalname: req.file.originalname,
            //         fullFileObject: req.file
            //     });
            // } else {
            //     res.send({
            //         success: false,
            //         message: "No file uploaded",
            //         body: req.body
            //     });
            // }
        // }
    );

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