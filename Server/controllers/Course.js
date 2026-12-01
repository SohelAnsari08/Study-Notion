const Course = require("../models/Course");
const Category = require("../models/Category");
const User = require("../models/User");
const {uploadImageToCloudinary} = require("../utils/imageUploader");
require("dotenv").config();



// create course handeler function
exports.createCourse = async(req, res) => {
    try{

        // fetch data
        const {courseName, courseDescription, whatYouWillLearn, price, tag,category} = req.body;

        // get thumnail
        const thumnail = req.files.thumnailImage; 

        // validation
        if(!courseName || !courseDescription || !whatYouWillLearn || !price || !tag || !thumnail){
            return res.status(400).json({
                success: false,
                message:"All fields are required",
            })
        }


        // check for instructor
        const userId = req.user.id;
        const instructorDetails = await User.findById(userId);
        console.log("Instructor Details", instructorDetails);

        if(!instructorDetails){
            return res.status(404).json({
                success: false,
                message:"Instructor details not found",
            })
        }

        //check given tag is valid or not
        const categoryDetails = await Category.findById(category);

        if(!categoryDetails){
            return res.status(404).json({
                success: false,
                message: "Tag details not found"
            })
        }

       // upload thumnail to cloudinary 
       const thumnailImage = await uploadImageToCloudinary(thumnail, process.env.FOLDER_NAME); 

        // create new course
        const newCourse = await Course.create({
            courseName,
            courseDescription,
            instructor: instructorDetails._id,
            whatYouWillLearn:whatYouWillLearn,
            price,
            tags:tag,
            category: categoryDetails._id,
            thumnail: thumnailImage.secure_url,
        });

        // add new course to the user schema of instructor
        await User.findByIdAndUpdate(
            {_id: instructorDetails._id},
            {
                $push:{
                    courses: newCourse._id
                }
            },
            {new: true}
        )

        // update tag ka schema
        await Category.findByIdAndUpdate(
            {_id:categoryDetails._id},
            {
                $push:{
                    course: newCourse._id,
                }
            },
            {new: true}
        )


        // send response
        return res.status(200).json({
            success: true,
            message: "Successfully created Course",
            data:newCourse
        })

    } catch(error){
        console.log("Error while Creating:",error);
        return res.status(500).json({
            success: false,
            message: `Error Creating Course: ${error.message}`
        })
    }
}


//getallcourses handeler function
exports.getAllCourses = async(req, res) => {
    try{
        const allCourses = await Course.find(
            {},
            {
                courseName: true,
                courseDescription:true,
                instructor: true,
                thumnail: true,
                ratingAndReviews: true,
                studentEnrolled: true
            }
        ).populate("instructor").exec();


        // send response
        return res.status(200).json({
            success: true,
            message: "Successfully fetched all course",
            data: allCourses
        })
    }catch(error){
        console.log("Error in Getting all Courses:",error);

        return res.status(500).json({
            success: false,
            message: `Error in Getting all Courses:${error.message}`
        })
    }
}

// get CourseDetails of specific course
exports.getCoursesDetails = async(req, res) => {
    try{
        // get ID
        const {courseId} = req.body;
        const coursesDetails = await Course.findById(courseId)
                                 .populate(
                                    {
                                        path:"instructor",
                                        populate:{
                                            path: "additionalDetails"
                                        },
                                    }
                                )
                                .populate("category")
                                .populate("ratingAndReviews")
                                .populate(
                                    {
                                        path:"courseContent",
                                        populate:{
                                            path:"subSection",
                                        }
                                    }).exec();
        
        // validation
        if(!coursesDetails){
            return res.status(400).json({
                success: false,
                message:`Could not find the course with ${courseId}` 
            })
        }
        
        // send response
        return res.status(200).json({
            success: true,
            message: "Successfully fetch all details of Course",
            data: coursesDetails,
        });



    }catch(error){
        console.log("Error in fetching courseDetails:",error);
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


