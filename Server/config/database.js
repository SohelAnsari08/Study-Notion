const mongoose = require("mongoose");

require("dotenv").config();

const dbConnect = async() => {
    mongoose.connect(process.env.MONGODB_URL)
    .then( () => {
        console.log("Successfully connected to Database");
    })
    .catch( (error) => {
        console.log(error);
        console.log("Database connection error");
        process.exit(1);
    })
}

module.exports = dbConnect;