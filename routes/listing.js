const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/ExpressError.js');
const { listingSchema } = require('../schema.js');
const Listing = require('../models/listing.js');
const { isLoggedIn } = require('../middleware.js');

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

// Crude Operation / Routing
// GET /listings - all listings Index route
router.get('/', wrapAsync(async (req, res) => {
    const allListing = await Listing.find({});
    res.render('listings/index.ejs', { allListing });
}));

// Create : New and Create Ruote
// GET /Listings/new - to form
router.get('/new', isLoggedIn, (req, res) => {  // added isLoggedIn middleware
    // console.log("=== DEBUG INFO ===");
    // console.log("req.user:", req.user);
    // console.log("req.isAuthenticated():", req.isAuthenticated());
    // console.log("Session ID:", req.sessionID);
    // console.log("Session:", req.session);
    // console.log("==================");

    // if (!req.isAuthenticated()) { // isAuthenticated method comes from passport
    //     req.flash('error', 'You must be logged in first!');
    //     return res.redirect('/login');
    // }
    res.render('listings/new.ejs');
});

// POST /listings
router.post('/',
    isLoggedIn,
    validateListing,
    wrapAsync(async (req, res, next) => {
        // let { title, des, img, price, location, country } = req.body;
        // if (!req.body.listing) {
        //     throw new ExpressError(400, "Send valid data for listing");
        // }
        const newListing = new Listing(req.body.listing);
        console.log("New post added : ", newListing);
        newListing.owner = req.user._id; // req.user is populated by passport
        await newListing.save();
        req.flash('success', 'Successfully made a new listing!');
        // console.log(newListing);
        res.redirect("/listings");
    }));

// GET /listings/:id - Read show route
router.get('/:id', wrapAsync(async (req, res, next) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews").populate('owner');
    if (!listing) {
        // return next(new ExpressError(404, "Listing not found"));
        req.flash('error', 'Cannot find that listing!');
        return res.redirect('/listings');
    }
    console.log(listing);
    res.render('listings/show.ejs', { listing });
}));

// GET /listings/:id/edit -> edit form
router.get("/:id/edit", isLoggedIn, wrapAsync(async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
        req.flash('error', 'Cannot find that listing!');
        return res.redirect('/listings');
    }
    res.render("listings/edit.ejs", { listing });
}));

// Update route
router.put('/:id', isLoggedIn, validateListing, wrapAsync(async (req, res) => {
    let { id } = req.params;
    // await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    // if (!req.body.listing) {
    //     throw new ExpressError(400, "Send valid response");
    // }
    // console.log(await Listing.findById(id));
    let listing = await Listing.findById(id);
    if (listing.owner.equals(req.user._id)) { // Check if the logged-in user is the owner
        await Listing.findByIdAndUpdate(id, { ...req.body.listing });
        req.flash('success', 'Successfully updated listing!');
        res.redirect(`/listings/${id}`);
    } else {
        req.flash('error', 'You do not have permission to do that!');
        return res.redirect(`/listings/${id}`);
    }
}));

// DELETE //listings/:id
router.delete('/:id', isLoggedIn, wrapAsync(async (req, res) => {
    let { id } = req.params;
    let deletedlist = await Listing.findByIdAndDelete(id);
    console.log("Deleted post : ", deletedlist);
    req.flash('success', 'Successfully deleted a listing!');
    res.redirect('/listings');
}));

module.exports = router;

//-------------------------------------------------------------------------