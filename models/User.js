const mongoose = require("mongoose");

const UserScheme = new mongoose.Schema({
    name: String ,
    email: {type : String , unique: true},
    password: String
});

module.exports = mongoose.model("User" , UserScheme);

