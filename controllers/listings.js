const Listing = require('../models/listing.js');
const { getCoordinates } = require('../utils/geocoder.js');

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
    const newListing = new Listing(req.body.listing);

    // If file is uploaded, set the img field
    if (req.file) {
        let url = req.file.path;
        let filename = req.file.originalname;
        newListing.img = { url: url, filename: filename };
    }
    // If no file is uploaded, img will use default values from schema

    // Geocode the location to get GeoJSON Point coordinates
    const locationString = `${newListing.location}, ${newListing.country}`;
    const geometry = await getCoordinates(locationString);
    newListing.geometry = geometry;

    newListing.owner = req.user._id; // req.user is populated by passport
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
    let originalImageURL = listing.img.url;
    originalImageURL = originalImageURL.replace("/uploads", "/uploads/h_300,w_250"); // Transform for smaller preview in edit form
    res.render("listings/edit.ejs", { listing, originalImageURL });
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;

    // DEBUG: Log what we receive from the form
    console.log("=== UPDATE DEBUG ===");
    console.log("req.body.listing:", req.body.listing);
    console.log("req.file:", req.file);
    console.log("===================");

    // Extract listing data from req.body (excluding image as it comes from req.file)
    let updateData = { ...req.body.listing };

    // CRITICAL FIX: Remove img field from updateData to prevent overwriting with empty/undefined value
    // When form has enctype="multipart/form-data", the img field in req.body.listing becomes empty string
    // This was causing the image to be saved as empty string instead of preserving the original image object
    delete updateData.img;

    console.log("updateData after deleting img:", updateData); // DEBUG: Check what we're updating

    // Update the listing with new data (findByIdAndUpdate returns old document by default)
    // Using {new: true} would return the updated document, but we fetch it again below anyway
    // IMPORTANT: We deliberately exclude img from updateData above to preserve existing image
    await Listing.findByIdAndUpdate(id, updateData);

    // Fetch the updated listing to work with latest data
    let listing = await Listing.findById(id);

    console.log("Listing after findById (before image update):", listing); // DEBUG: Check listing state

    // If a new image file is uploaded, update the image field separately
    if (typeof req.file !== 'undefined') {
        let url = req.file.path;
        let filename = req.file.originalname;
        listing.img = { url: url, filename: filename };
        await listing.save(); // Save the updated image to the database
    }
    
    // Geocode the location if location or country has changed
    if (updateData.location || updateData.country) {
        const locationString = `${listing.location}, ${listing.country}`;
        const geometry = await getCoordinates(locationString);
        listing.geometry = geometry;
        await listing.save();
    }
    
    // Note: If no new image is uploaded, the existing image object {url, filename} will remain unchanged
    // The delete updateData.img above ensures we don't overwrite it with empty string

    console.log("Final updated listing:", listing); // DEBUG: Check final state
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

// Search listings controller function
module.exports.searchListings = async (req, res) => {
    try {
        const { q, category } = req.query;
        let searchQueryObj = {}; // Changed variable name to avoid confusion
        const searchQuery = q || ''; // Search query string for display

        // Build search query for title, description, location
        if (q && q.trim()) {
            searchQueryObj.$or = [
                { title: { $regex: q, $options: 'i' } },
                { des: { $regex: q, $options: 'i' } },
                { location: { $regex: q, $options: 'i' } },
                { country: { $regex: q, $options: 'i' } }
            ];
        }

        // Add category filter if provided
        if (category && category !== 'All') {
            searchQueryObj.category = category;
        }

        // Execute search query
        const searchResults = await Listing.find(searchQueryObj);

        // Calculate similarity score for better ranking
        const rankedResults = searchResults.map(listing => {
            let score = 0;

            if (q && q.trim()) {
                const queryLower = q.toLowerCase();
                
                // Title match gets highest score
                if (listing.title.toLowerCase().includes(queryLower)) {
                    score += 100;
                }
                
                // Location match
                if (listing.location.toLowerCase().includes(queryLower)) {
                    score += 80;
                }
                
                // Country match
                if (listing.country.toLowerCase().includes(queryLower)) {
                    score += 60;
                }
                
                // Description match
                if (listing.des.toLowerCase().includes(queryLower)) {
                    score += 40;
                }
            }

            return { listing, score };
        });

        // Sort by relevance score (highest first)
        rankedResults.sort((a, b) => b.score - a.score);
        const sortedListings = rankedResults.map(r => r.listing);

        res.render('listings/search.ejs', { 
            searchResults: sortedListings, 
            searchQuery: searchQuery,
            selectedCategory: category || 'All'
        });
    } catch (error) {
        console.error('Search error:', error);
        req.flash('error', 'Error performing search!');
        res.redirect('/listings');
    }
};
//-------------------------------------------------------------------------