
const RatingAndReviews = require("../models/RatingAndReviews");
const Course = require("../models/Course");
const { default: mongoose } = require("mongoose");


// create rating
exports.createRating = async(req, res) => {
    try{

        // get data
        const {courseId,rating, reviews} = req.body;
        // user id
        const userId = req.user.id;
        // console.log("CourseId:",courseId);
        // console.log("rating:",rating);
        // console.log("reviews:",reviews);
        // console.log("UserId",userId);
        // validation
        if(!rating || !reviews || !userId || !courseId){
            // console.log("Missing data");
            return res.status(400).json({
                success: false,
                message: "Missing Data"
            })
        }

        // check user is enrolled in course or not
        const courseDetails = await Course.findOne(
            {_id:courseId,
                studentEnrolled: {$elemMatch: {$eq: userId}}
            },
        );

        if(!courseDetails){
            return res.status(404).json({
                success: false,
                message: "User is not enrolled in the course"
            });
        }

        // check user already reviewed the course
        const alreadyReaviewed = await RatingAndReviews.findOne({
            user : userId,
            course: courseId,
        })

        if(alreadyReaviewed){
            return res.status(403).json({
                success: false,
                message: "User already reviewed the course"
            });
        }

        // create entry in DB
        const createRating = await RatingAndReviews.create({
            rating:rating,
            review:reviews,
            user:userId,
            course: courseId
        });

        // update the course rating
        await Course.findByIdAndUpdate(
            courseId,
            {
                $push:{
                    ratingAndReviews: createRating._id,
                }
            }
        )

        // send response
        return res.status(200).json({
            success: true,
            message: "Successfully created a rating"
        });
        
    }catch(error){
        console.log("Error while creating a Rating:",error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// getAverage rating
exports.getAverageRating = async(req, res) => {
    try{
        // get course id
        const {courseId} = req.body;

        // calculate the average rating 
        const result = await RatingAndReviews.aggregate([
            {
                $match:{
                    course: new mongoose.Types.ObjectId(courseId)
                }
            },
            {
                $group:{
                    _id: null,
                    averageRating : { $avg: "$rating"}
                }
            },
        ]);

        // return avg rating
        if(result.length > 0){
            return res.status(200).json({
                success: true,
                averageRating : result[0].averageRating,
            });
        }

        // if no rating exist 
        return res.status(200).json({
                success: true,
                message:"No rating exist for this course",
                averageRating :0,
            });

    }catch(error){
        console.log("Error in average Rating:",error);
        return res.status(500).json({
            success: false,
            message:"Error in average Rating"
        })
    }
}


// getAllrating
exports.getAllRating = async(req, res) => {
    try{

        const allRating = await RatingAndReviews.find({})
                                .sort({rating: "desc"})
                                .populate({
                                    path:"user",
                                    select :"firstName lastName email image"
                                })
                                .populate({
                                    path: "course",
                                    select: "courseName"
                                })
                                .exec();


        // send response
        return res.status(200).json({
            success: true,
            message:"All message fetched successfully",
            allRating: allRating
        });

    }catch(error){
        console.log("Error in getting all Rating:",error);
        return res.status(500).json({
            success: false,
            message:"Error in getting all Rating"
        })
    }
}
