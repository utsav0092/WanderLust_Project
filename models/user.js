const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const passportLocalMongoose = require('passport-local-mongoose');

const UserSchema = new Schema({
    email: {
        type: String,
        required: true,
        // unique: true
    },
    // username: {
    //     type: String,
    //     required: true,
    //     // unique: true
    // },
    // password: {
    //     type: String,
    //     required: true
    // }
});

// adds username, hash and salt fields to store the username, the hashed password and the salt value.
UserSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model('User', UserSchema);