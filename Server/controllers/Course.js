const Course = require("../models/Course");
const Category = require("../models/Category");
const User = require("../models/User");
const SubSection = require("../models/SubSection");
const Section = require("../models/Section");
const CourseProgress = require("../models/courseProgress");
const {uploadImageToCloudinary} = require("../utils/imageUploader");
const { convertSecondsToDuration } = require("../utils/secToDuration")
require("dotenv").config();


// create course handeler function
exports.createCourse = async(req, res) => {
    try{

        // fetch data
        const {courseName, courseDescription, whatYouWillLearn, price, tag,instruction,category} = req.body;
        
        // get thumnail
        const thumnail = req.files.thumnailImage; 
  
        // validation
        if(!courseName || !courseDescription || !whatYouWillLearn || !price || !tag || !instruction|| !thumnail){
            // console.log("Missing");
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
            instruction: instruction,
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

// edit a course
exports.editCourse = async (req, res) => {
  try {
    const { courseId } = req.body
    const updates = req.body

    // Find course
    const course = await Course.findById(courseId)

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      })
    }

    // Update thumbnail if provided
    if (req.files?.thumbnailImage) {
      console.log("Thumbnail update")

      const thumbnail = req.files.thumbnailImage

      const thumbnailImage = await uploadImageToCloudinary(
        thumbnail,
        process.env.FOLDER_NAME
      )

      course.thumnail = thumbnailImage.secure_url
    }

    // Update course fields
    for (const key in updates) {
      if (Object.prototype.hasOwnProperty.call(updates, key)) {

        // Skip courseId
        if (key === "courseId") continue

        // Parse array fields
        if (key === "tag" || key === "instructions") {
          course[key] = JSON.parse(updates[key])
        } else {
          course[key] = updates[key]
        }
      }
    }

    // Save updated course
    await course.save()

    // Fetch updated course with populated fields
    const updatedCourse = await Course.findById(courseId)
      .populate({
        path: "instructor",
        populate: {
          path: "additionalDetails",
        },
      })
      .populate("category")
      .populate("ratingAndReviews")
      .populate({
        path: "courseContent",
        populate: {
          path: "subSection",
        },
      })
      .exec()

    return res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: updatedCourse,
    })

  } catch (error) {
    console.error("EDIT COURSE ERROR:", error)

    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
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
        console.log(courseId);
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

exports.getFullCourseDetails = async (req, res) => {
  try {
    const { courseId } = req.body
    const userId = req.user.id
    const courseDetails = await Course.findOne({
      _id: courseId,
    })
      .populate({
        path: "instructor",
        populate: {
          path: "additionalDetails",
        },
      })
      .populate("category")
      .populate("ratingAndReviews")
      .populate({
        path: "courseContent",
        populate: {
          path: "subSection",
        },
      })
      .exec()

    let courseProgressCount = await CourseProgress.findOne({
      courseID: courseId,
      userId: userId,
    })

    console.log("courseProgressCount : ", courseProgressCount)

    if (!courseDetails) {
      return res.status(400).json({
        success: false,
        message: `Could not find course with id: ${courseId}`,
      })
    }

    // if (courseDetails.status === "Draft") {
    //   return res.status(403).json({
    //     success: false,
    //     message: `Accessing a draft course is forbidden`,
    //   });
    // }

    let totalDurationInSeconds = 0
    courseDetails.courseContent.forEach((content) => {
      content.subSection.forEach((subSection) => {
        const timeDurationInSeconds = parseInt(subSection.timeDuration)
        totalDurationInSeconds += timeDurationInSeconds
      })
    })

    const totalDuration = convertSecondsToDuration(totalDurationInSeconds)

    return res.status(200).json({
      success: true,
      data: {
        courseDetails,
        totalDuration,
        completedVideos: courseProgressCount?.completedVideos
          ? courseProgressCount?.completedVideos
          : [],
      },
    })
  } catch (error) {
    console.log("error:",error);
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Get a list of Course for a given Instructor
exports.getInstructorCourses = async (req, res) => {
  try {
    // Get the instructor ID from the authenticated user or request body
    const instructorId = req.user.id

    // Find all courses belonging to the instructor
    const instructorCourses = await Course.find({
      instructor: instructorId,
    }).sort({ createdAt: -1 })

    // Return the instructor's courses
    res.status(200).json({
      success: true,
      data: instructorCourses,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Failed to retrieve instructor courses",
      error: error.message,
    })
  }
}

// Delete Course
exports.deleteCourse = async (req, res) => {
  try {
    const { courseId } = req.body

    // Find the course
    const course = await Course.findById(courseId)
    if (!course) {
      return res.status(404).json({ message: "Course not found" })
    }

    // Unenroll students from the course
    const studentsEnrolled = course.studentEnrolled
    for (const studentId of studentsEnrolled) {
      await User.findByIdAndUpdate(studentId, {
        $pull: { courses: courseId },
      })
    }

    // Delete sections and sub-sections
    const courseSections = course.courseContent
    for (const sectionId of courseSections) {
      // Delete sub-sections of the section
      const section = await Section.findById(sectionId)
      if (section) {
        const subSections = section.subSection
        for (const subSectionId of subSections) {
          await SubSection.findByIdAndDelete(subSectionId)
        }
      }

      // Delete the section
      await Section.findByIdAndDelete(sectionId)
    }

    // Delete the course
    await Course.findByIdAndDelete(courseId)

    return res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    })
  }
}
