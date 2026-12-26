const Profile = require("../models/Profile");
const User  = require("../models/User");
const Course = require("../models/Course");
const {uploadImageToCloudinary} = require("../utils/imageUploader");
const mongoose = require("mongoose");

exports.updateProfile = async(req, res) => {
    try{
        // data fetch
        const {dateOfBirt="", about="", contactNumber, gender} = req.body;
        
        // get user ID
        const userId = req.user.id;
        //validation 
        if(!contactNumber || !gender || !userId){
            return res.status(400).json({
                success: false,
                message: "Missing Data"
            });
        }

        // find user using userID
        const userDetails = await User.findById(userId);
        
        // find profile
        const profileId = userDetails.additionalDetails;

        // update profile
        const profileDetails = await Profile.findByIdAndUpdate(
            profileId,
            {
                gender: gender,
                dateOfBirth:dateOfBirt,
                about:about,
                contactNumber:contactNumber
            },
            {new:true}
        )

        //send response
        return res.status(200).json({
            success: true,
            message: "Profile updated Successfully",
            data: profileDetails
        });

    }catch(error){
        console.log("Error in updating the profile:",error.message);
        return res.status(500).json({
            success: false,
            message: "Error in updating the profile"
        });
    }
}

// delete profile
// Explore -> how we can schedule delete operation
exports.deleteAccount = async(req, res) => {

    // Start a session for the transaction
    const session = await mongoose.startSession();
    session.startTransaction();

    try{
        // get user iD
        const userId = req.user.id;

        const userDetails = await User.findById(userId);

        // validation
        if(!userDetails){
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // find profile
        const profileDetails= userDetails.additionalDetails;

        // delete profile
        if(profileDetails){ 
            await Profile.findByIdAndDelete(profileDetails)
        };

        // delete user from enrolled courses
        await Course.updateMany(
            {studentEnrolled:userId},
            {
                $pull: {
                    studentEnrolled:userId,
                }
            },
            {session} // Ensure this is part of the transaction
        )

        // delete user
        await User.findByIdAndDelete(userId);

        

        // Commit the transaction - all changes saved permanently
        await session.commitTransaction();
        session.endSession();

        // send response
        return res.status(200).json({
            success: true,
            message: "Account Deleted Successfully"
        })



    }catch(error){
        // If anything fails, abort the transaction and undo changes
        await session.abortTransaction();
        session.endSession();

        console.log("Error in deleting the Account:",error.message);
        return res.status(500).json({
            success: false,
            message: "Error in deleting the Account"
        });
    }
}

// get user all details
exports.getAllUserDetails = async(req, res) => {
    try{    
        // get Id
        const userId = req.user.id;

        // validation
        if(!userId){
            return res.status(400).json({
                success: false,
                message: "Missing Details"
            });
        }

        // find user
        const userDetails = await User.findById(userId).populate("additionalDetails").exec();

        userDetails.password = undefined;

        return res.status(200).json({
            success: true,
            message: "User data fetched Successfully",
            data:userDetails
        });


    }catch(error){
        console.log("Error in fetching Data:",error.message);
        return res.status(500).json({
            success: false,
            message: "Error in fetching Data"
        });
    }
}

// update profile picture
exports.updateProfilePicture = async(req, res) => {
    try{
        console.log("Started");
        const picture = req.files.profilePic;
        const userId = req.user.id;

        if(!picture){
            return res.status(400).json({
                success:false,
                message:"Missing Data"
            })
        }

        const pictureDetails = await uploadImageToCloudinary(picture,process.env.FOLDER_NAME);
        console.log("Uploaded to cloudinary:",pictureDetails);
        await User.findByIdAndUpdate(
            userId,
            {
                image: pictureDetails.secure_url,
            },
            {new:true},
        );

        return res.status(200).json({
            success: true,
            message: "Profile Picture Updated successfully",
            imageUrl: pictureDetails.secure_url
        })

    }catch(error){
        console.log("Error while updating profile:", error.message);
        return res.status(500).json({
            success: false,
            message: "Error while updating profile"
        });
    }
}

// get User Enrolled Courses
exports.getEnrolledCourses = async(req, res) => {
    try{
        const userId = req.user.id;
        const userDetails = await User.findOne({
            _id: userId,
        })
        .populate({
            path: "courses",
            populate: {
                path: "courseContent",
                populate:{
                    path: "subSection"
                }
            },
        })
        .exec();

        if(!userDetails){
            return res.status(404).json({
                success: false,
                message: `Could not find user with if ${userId}`
            })
        }
        userDetails.password = undefined;
        return res.status(200).json({
            success: true,
            message: "Successfully fetched Enrolled courses",
            data: userDetails,
        })

    }catch(error){
        return res.status(500).json({
            success: false,
            message: `Error in Getting Enrolled Courses ${error.message}`
        })
    }
}


exports.instructorDashboard = async (req, res) => {
  try {
    const courseDetails = await Course.find({ instructor: req.user.id })

    const courseData = courseDetails.map((course) => {
      const totalStudentsEnrolled = course.studentEnrolled.length
      const totalAmountGenerated = totalStudentsEnrolled * course.price

      // Create a new object with the additional fields
      const courseDataWithStats = {
        _id: course._id,
        courseName: course.courseName,
        courseDescription: course.courseDescription,
        // Include other course properties as needed
        totalStudentsEnrolled,
        totalAmountGenerated,
      }

      return courseDataWithStats
    })

    res.status(200).json({ courses: courseData })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Internal Server Error" })
  }
}

