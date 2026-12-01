const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    courseName : {
        type:String,
        required: true,
        trim: true
    },
    courseDescription : {
        type:String,
        required: true,
        trim: true
    },
    instructor : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true
    },
    whatYouWillLearn: {
        type:String,
        required: true,
        trim: true
    },
    courseContent:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Section",
        }
    ],
    ratingAndReviews:[
        {
           type: mongoose.Schema.Types.ObjectId,
           ref: "RatingAndReviews", 
        }
    ],
    price:{
        type:String,
        trim:true
    },
    thumnail:{
        type: String,
        required: true
    },
    category:{
        type: mongoose.Schema.Types.ObjectId,
        // required:true,
        ref: "Category"
    },
    tags:{
        type: String,
        trim: true,
        required: true
    },
    studentEnrolled :[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    instruction:{
        type: String
    },
    status:{
        type: String,
        enum: ["draft", "published"]
    }
});

module.exports = mongoose.model("Course",courseSchema);