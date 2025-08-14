// File just to add the intial data in database

const mongoose = require('mongoose');
const initdata = require('./data.js');
const Listing = require('../models/listing.js');

const mongoURL = 'mongodb://127.0.0.1:27017/wonderlust';
async function main() {
    await mongoose.connect(mongoURL);
}
main()
    .then(res => console.log(res))
    .catch(err => console.log(err));

const initDB = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(initdata.data);
    console.log("Data initialization done");
};

initDB();