// Reguler setup
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Listing = require('./models/listing.js');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');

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
    .then(res => console.log("connected"))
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

app.get('/', (req, res) => {
    res.send("Hello To Home Page");
});

// Crude Operation / Routing

// GET /listings - all listings Index route
app.get('/listings', async (req, res) => {
    const allListing = await Listing.find({});
    res.render('listings/index.ejs', { allListing });
});

// Create : New and Create Ruote
// GET /Listings/new - to form
app.get('/listings/new', (req, res) => {
    res.render('listings/new.ejs');
});
// POST /listings
app.post('/listings', async (req, res) => {
    // let { title, des, img, price, location, country } = req.body;
    const newListing = new Listing(req.body.listing);
    console.log("New post added : ", newListing);
    await newListing.save();
    // console.log(newListing);
    res.redirect(302, "/listings");
});

// GET /listings/:id - Read show route
app.get('/listings/:id', async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render('listings/show.ejs', { listing });
});

// Update: Edit and Update Route
// GET /listings/:id/edit -> edit form
app.get("/listings/:id/edit", async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    res.render("listings/edit.ejs", { listing });
});

// Update route
app.put('/listings/:id', async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    // console.log(await Listing.findById(id));
    res.redirect(302, `/listings/${id}`);
});

// Delete : delete the post
// DELETE //listings/:id
app.delete('/listings/:id', async (req, res) => {
    let { id } = req.params;
    let deletedlist = await Listing.findByIdAndDelete(id);
    console.log("Deleted post : ", deletedlist);
    res.redirect(302, '/listings');
});

//-------------------------------------------------------------------------

//Listening port
app.listen(port, hostname, () => {
    console.log(`App is running on http://${hostname}:${port}/listings`);
});