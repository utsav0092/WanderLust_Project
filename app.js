// Load environment variables from .env file
if (process.env.NODE_ENV != 'production') { // Only in development
    require('dotenv').config();
    // console.log(process.env.SECRET);
}

// Reguler setup 
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
// const Listing = require('./models/listing.js');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const session = require('express-session'); // to manage session in express apps
const MongoStore = require('connect-mongo'); // to store session on MongoDB Atlas
const flash = require('connect-flash');
// const wrapAsync = require('./utils/wrapAsync.js');
// const ExpressError = require('./utils/ExpressError.js');
// const { listingSchema, reviewSchema } = require('./schema.js');
// const Review = require('./models/review.js');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js');

// Routes
const listings = require('./routes/listing.js');
const reviews = require('./routes/review.js');
const userRoutes = require('./routes/user.js');

// Express app setup
const app = express();
const hostname = '127.0.0.1';
const port = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, "/public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// for creating templates like includes in ejs
app.engine('ejs', ejsMate);

//-----------------------------------------------------------------------

//Atlas setup
const dbURL = process.env.ATLAS_URL || 'mongodb://127.0.0.1:27017/wonderlust';

// MongoDB setup
const mongoURL = dbURL;

// Connect to MongoDB FIRST
async function connectDB() {
    try {
        await mongoose.connect(mongoURL);
        console.log("Database connected");
        return true;
    } catch (err) {
        console.log("Database connection error:", err);
        return false;
    }
}

//-------------------------------------------------------------------------

// Session Store in MongoDB Atlas to avoid memory leaks using connect-mongo
// Create store after DB connection (or it will fail)
let storeConfig = {
    mongoUrl: mongoURL,
    touchAfter: 24 * 60 * 60, // time period in seconds
    autoRemove: 'interval',
    autoRemoveInterval: 10 // Remove expired sessions every 10 minutes
};

// Add crypto safely with error handling
try {
    storeConfig.crypto = {
        secret: 'thisshouldbeabettersecretforenryption12345',
    };
} catch (err) {
    console.log('Crypto error, continuing without encryption:', err.message);
}

const store = MongoStore.create(storeConfig);

store.on("error", function (err) {
    console.log("SESSION STORE ERROR", err);
});

//-------------------------------------------------------------------------

// Session configuration options for express-session middleware 
const sessionOptions = {
    store: store, // to store session in MongoDB Atlas
    secret: 'thisshouldbeabettersecretforenryption12345',
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 1000 * 60 * 60 * 24 * 7, // 1 week
        maxAge: 1000 * 60 * 60 * 24 * 7, // 1 week
        // secure: true, // only works on https
        httpOnly: true, // JS on client side cannot access the cookie
    }
};

//-------------------------------------------------------------------------

// Endpoints / Routes
// app.get('/', (req, res) => {
//     res.send("Hello world this is Root here");
// });

//-------------------------------------------------------------------------

// Session and Flash configuration
app.use(session(sessionOptions));

// Flash setup
app.use(flash());

//-------------------------------------------------------------------------

// Passport setup
app.use(passport.initialize());  // initialize passport
app.use(passport.session()); // use passport to manage session
passport.use(new LocalStrategy(User.authenticate())); // use static authenticate method of model in LocalStrategy

passport.serializeUser(User.serializeUser()); // how to store user in session
passport.deserializeUser(User.deserializeUser()); // how to get user from session

//-------------------------------------------------------------------------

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

// Middleware to pass flash messages and current user to all templates
app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.currUser = req.user; // Make current user available to all templates
    next();
});

//-------------------------------------------------------------------------
// Demo User for testing purpose

// app.get('/demouser', async (req, res) => {
//     const fakeuser = new User({
//         email: 'fakeuser@example.com',
//         username: 'fakeuser',
//     });
//     let registeredUser = await User.register(fakeuser, 'chotaPassword123')
//     // register method comes from passport-local-mongoose
//     res.send(registeredUser);
// });

//-------------------------------------------------------------------------
// Listing Routes
app.use('/listings', listings);

//------------------------------------------------------------------------- 
// Review Routes
app.use('/listings/:id/reviews', reviews);

//-------------------------------------------------------------------------
// User Routes
app.use('/', userRoutes);

//-------------------------------------------------------------------------

// This will run for any route that hasn't been matched above
app.all("*", (req, res, next) => {
    const ExpressError = require('./utils/ExpressError.js');
    next(new ExpressError(404, "Page Not Found"));
});

// Error Handling Middleware
app.use((err, req, res, next) => {
    // res.send("something went wrong");
    let { statusCode = 500, message = "Something went wrong!" } = err;
    // res.status(statusCode).send(message);
    res.status(statusCode).render("error.ejs", { err });
});

//-------------------------------------------------------------------------

//Listening port
connectDB().then(() => {
    app.listen(port, hostname, () => {
        console.log(`App is running on http://${hostname}:${port}/listings`);
    });
}).catch((err) => {
    console.error("Failed to start server - Database connection error:", err);
    process.exit(1);
});