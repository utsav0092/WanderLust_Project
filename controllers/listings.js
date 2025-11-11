const Listing = require('../models/listing.js');

// function for wrapping async functions to catch errors in express routes
module.exports.index = async (req, res) => {
    const allListing = await Listing.find({});
    res.render('listings/index.ejs', { allListing });
};
//-------------------------------------------------------------------------

// GET /listings/new - New form route
module.exports.newListingForm = (req, res) => {  // added isLoggedIn middleware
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
};

// Create route - POST /listings
module.exports.createListing = async (req, res, next) => {
    let url = req.file.path;
    // let filename = req.file.filename;
    let filename = req.file.originalname;
    // console.log(url, "...", filename);

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id; // req.user is populated by passport
    newListing.img = { url: url, filename: filename }; // Set img field with URL and filename
    await newListing.save();
    console.log("New post added : ", newListing);
    req.flash('success', 'Successfully made a new listing!');
    res.redirect("/listings");
};
//-------------------------------------------------------------------------

// Show listings controller function
module.exports.showListings = async (req, res, next) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({ path: "reviews", populate: { path: "author" } }).populate('owner'); // Nested populate to get author of each review
    if (!listing) {
        // return next(new ExpressError(404, "Listing not found"));
        req.flash('error', 'Cannot find that listing!');
        return res.redirect('/listings');
    }
    console.log(listing);
    res.render('listings/show.ejs', { listing });
};
//-------------------------------------------------------------------------

// Edit form controller function
module.exports.renderEditForm = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
        req.flash('error', 'Cannot find that listing!');
        return res.redirect('/listings');
    }
    res.render("listings/edit.ejs", { listing });
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    // await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    // if (!req.body.listing) {
    //     throw new ExpressError(400, "Send valid response");
    // }
    // console.log(await Listing.findById(id));

    // let listing = await Listing.findById(id);
    // if (!listing.owner.equals(res.locals.currUser._id)) { // Check if the logged-in user is the owner
    //     req.flash('error', 'You do not have permission to do that!');
    //     return res.redirect(`/listings/${id}`);
    // }
    await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    req.flash('success', 'Successfully updated listing!');
    res.redirect(`/listings/${id}`);
};
//-------------------------------------------------------------------------

// Delete listing controller function
module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    let deletedlist = await Listing.findByIdAndDelete(id);
    console.log("Deleted post : ", deletedlist);
    req.flash('success', 'Successfully deleted a listing!');
    res.redirect('/listings');
};
//-------------------------------------------------------------------------