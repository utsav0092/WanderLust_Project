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
const Review = require('./review.js');

// Schema
const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    des: {
        type: String,
        required: true,
    },
    img: {
        // type: String,
        // // default value set using ternary operator (src : mongoose -> doc -> virtual)
        // default: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
        // set: (v) =>
        //     v === ""
        //         ? "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
        //         : v,
        // Using an object to store both URL and filename
        url: String,
        filename: String,
    },
    price: {
        type: Number,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    country: {
        type: String,
        required: true,
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User"
    }
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
});

// Model of the Schema
const Listing = mongoose.model("Listing", listingSchema);

// Exporting to other files
module.exports = Listing;