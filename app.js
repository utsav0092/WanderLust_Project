// Reguler setup 
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Listing = require('./models/listing.js');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const wrapAsync = require('./utils/wrapAsync.js');
const ExpressError = require('./utils/ExpressError.js');
const { listingSchema, reviewSchema } = require('./schema.js');
const Review = require('./models/review.js');

// Express app setup
const app = express();
const hostname = '127.0.0.1';
const port = 8080;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, "/public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// for creating templates like includes in ejs
app.engine('ejs', ejsMate);

//-----------------------------------------------------------------------

// MongoDB setup
const mongoURL = 'mongodb://127.0.0.1:27017/wonderlust';
async function main() {
    await mongoose.connect(mongoURL);
}
main()
    .then(res => console.log("Database connected"))
    .catch(err => console.log(err));

//-------------------------------------------------------------------------

// Endpoints / Routes
// app.get('/', (req, res) => {
//     res.send("Hello world");
// });

// For sample input
// app.get('/testListing', async (req, res) => {
//     let samplelisting = new Listing({
//         title: "My second new Villa",
//         des: "By the beach oppsite side",
//         price: 20000.1,
//         location: "Navi Mumbai",
//         country: "India"
//     });

//     await samplelisting.save();
//     console.log("sample is saved");
//     res.send("Success");
//     // .then(res => console.log(res))
//     // .catch(err => console.log(err));
// });

//-------------------------------------------------------------------------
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

//-------------------------------------------------------------------------

app.get('/', (req, res) => {
    res.send("Hello To Home Page");
});

// Crude Operation / Routing

// GET /listings - all listings Index route
app.get('/listings', wrapAsync(async (req, res) => {
    const allListing = await Listing.find({});
    res.render('listings/index.ejs', { allListing });
}));

// Create : New and Create Ruote
// GET /Listings/new - to form
app.get('/listings/new', (req, res) => {
    res.render('listings/new.ejs');
});

// POST /listings
app.post('/listings',
    validateListing,
    wrapAsync(async (req, res, next) => {
        // let { title, des, img, price, location, country } = req.body;
        // if (!req.body.listing) {
        //     throw new ExpressError(400, "Send valid data for listing");
        // }
        const newListing = new Listing(req.body.listing);
        console.log("New post added : ", newListing);
        await newListing.save();
        // console.log(newListing);
        res.redirect("/listings");
    }));

// GET /listings/:id - Read show route
app.get('/listings/:id', wrapAsync(async (req, res, next) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    if (!listing) {
        return next(new ExpressError(404, "Listing not found"));
    }
    res.render('listings/show.ejs', { listing });
}));

// GET /listings/:id/edit -> edit form
app.get("/listings/:id/edit", wrapAsync(async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
        return next(new ExpressError(404, "Listing not found"));
    }
    res.render("listings/edit.ejs", { listing });
}));

// Update route
app.put('/listings/:id', validateListing, wrapAsync(async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    // if (!req.body.listing) {
    //     throw new ExpressError(400, "Send valid response");
    // }
    // console.log(await Listing.findById(id));
    res.redirect(`/listings/${id}`);
}));

// DELETE //listings/:id
app.delete('/listings/:id', wrapAsync(async (req, res) => {
    let { id } = req.params;
    let deletedlist = await Listing.findByIdAndDelete(id);
    console.log("Deleted post : ", deletedlist);
    res.redirect('/listings');
}));

// Review Routes
//POST /listings/:id/reviews
app.post("/listings/:id/reviews", validateReview, wrapAsync(async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    await newReview.save();
    listing.reviews.push(newReview._id);
    await listing.save();
    res.redirect(`/listings/${listing._id}`);
}));

// Review Delete Route
// DELETE /listings/:id/reviews/:reviewId
app.delete("/listings/:id/reviews/:reviewId", wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listings/${id}`);
}));

//-------------------------------------------------------------------------

// // This will run for any route that hasn't been matched above
// app.all("*", (req, res, next) => {
//     next(new ExpressError(404, "Page Not Found"));
// });

// Error Handling Middleware
app.use((err, req, res, next) => {
    // res.send("something went wrong");
    let { statusCode = 500, message = "Something went wrong!" } = err;
    // res.status(statusCode).send(message);
    res.status(statusCode).render("error.ejs", { err });
});

//-------------------------------------------------------------------------

//Listening port
app.listen(port, hostname, () => {
    console.log(`App is running on http://${hostname}:${port}/listings`);
});