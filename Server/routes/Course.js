const express = require("express");
const router = express.Router();

// import controller from courses
const {createCourse, getAllCourses, getCoursesDetails} = require("../controllers/Course");


// import categories controller
const {createCategory, getAllCategory, categoryPageDetails} =  require("../controllers/Category");


// import section controller
const {createSection, updateSection ,deleteSection} = require("../controllers/Section");


// import sub sectio controllers
const {createSubSection, updateSubSection, deleteSubSection} =require("../controllers/SubSection");


// import rating controllers
const {createRating, getAverageRating, getAllRating} = require("../controllers/RatingAndReviews");


//import middleWares
const {auth, isStudent, isInstructor, isAdmin} = require("../middlewares/auth");


// ************************************************************************************************
//                                   Course Routes
// ************************************************************************************************

//                                    *COURSES*
// Courses can Only be Created by Instructors
router.post("/createCourse", auth, isInstructor, createCourse)
// Get all Registered Courses
router.get("/getAllCourses", getAllCourses)
// Get Details for a Specific one Courses
router.post("/getCourseDetails", getCoursesDetails)

//                                    *Section*
//Add a Section to a Course
router.post("/addSection", auth, isInstructor, createSection)
// Update a Section
router.post("/updateSection", auth, isInstructor, updateSection)
// Delete a Section
router.post("/deleteSection", auth, isInstructor, deleteSection)

//                                    *SUB_SECTION*
// Edit Sub Section
router.post("/updateSubSection", auth, isInstructor, updateSubSection)
// Delete Sub Section
router.post("/deleteSubSection", auth, isInstructor, deleteSubSection)
// Add a Sub Section to a Section
router.post("/addSubSection", auth, isInstructor, createSubSection)


// ************************************************************************************************
//                                   Category Routes (Only by Admin)
// ************************************************************************************************

// Category can Only be Created by Admin
// TODO: Put IsAdmin Middleware here
router.post("/createCategory", auth, isAdmin, createCategory)
router.get("/getAllCategories", getAllCategory)
router.post("/getCategoryPageDetails", categoryPageDetails)

// ************************************************************************************************
//                                   Rating and Reviews
// ************************************************************************************************

router.post("/createRating", auth, isStudent, createRating)
router.get("/getAverageRating", getAverageRating)
router.get("/getReviews", getAllRating)

module.exports = router


