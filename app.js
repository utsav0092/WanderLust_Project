// Reguler setup 
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
// const Listing = require('./models/listing.js');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
// const wrapAsync = require('./utils/wrapAsync.js');
// const ExpressError = require('./utils/ExpressError.js');
// const { listingSchema, reviewSchema } = require('./schema.js');
// const Review = require('./models/review.js');

const listings = require('./routes/listing.js');
const reviews = require('./routes/review.js');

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

//-------------------------------------------------------------------------

// Listing Routes
app.use('/listings', listings);

//------------------------------------------------------------------------- 
// Review Routes
app.use('/listings/:id/reviews', reviews);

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