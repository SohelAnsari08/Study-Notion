const mongoose = require("mongoose");
const Course = require("./Course");

const ratingAndReviewsSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User",
    },
    rating:{
        type: String,
        required: true,
    },
    review:{
        type: String,
        required: true,
    },
    course:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Course",
    },
});

module.exports = mongoose.model("RatingAndReviews", ratingAndReviewsSchema);