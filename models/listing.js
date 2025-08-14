/**
 * Model : Listing
 * * title - String
 * description - String
 * image - String (URL)
 * price - Number
 * location - String
 * country - String
 */
//-------------------------------------------------------------------------

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Schema
const listingSchema = new Schema({
    title: {
        type: String,
        required: true, // title is required
    },
    des: {
        type: String,
        required: true, // description is required
    },
    img: {
        type: String,
        // default value set using ternary operator (src : mongoose -> doc -> virtual)
        default: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8&auto=format&fit=crop&w=800&q=60",
        set: (v) =>
            v === ""
                ? "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8&auto=format&fit=crop&w=800&q=60"
                : v,
    },
    price: {
        type: Number,
        required: true, // price is required
    },
    location: {
        type: String,
        required: true, // location is required
    },
    country: {
        type: String,
        required: true, // country is required
    }
});

// Model of the Schema
const Listing = mongoose.model("Listing", listingSchema);

// Exporting to other files
module.exports = Listing;