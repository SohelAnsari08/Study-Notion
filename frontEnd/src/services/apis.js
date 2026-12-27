
const BASE_URL = process.env.REACT_APP_BASE_URL
// console.log("Base url:"+ BASE_URL);

// AUTH ENDPOINTS
export const authEndpoints = {
  SENDOTP_API: BASE_URL + "/auth/sendotp",
  SIGNUP_API: BASE_URL + "/auth/signup",
  LOGIN_API: BASE_URL + "/auth/login",
  RESETPASSTOKEN_API: BASE_URL + "/auth/reset-password-token",
  RESETPASSWORD_API: BASE_URL + "/auth/reset-password",
}

export const categories = {
    CATEGORIES_API : BASE_URL + "/course/getAllCategories",
}

export const studentEndpoints = {
  COURSE_PAYMENT_API: BASE_URL + "/payment/capturePayment",
  COURSE_VERIFY_API: BASE_URL + "/payment/verifyPayment",
  SEND_PAYMENT_SUCCESS_EMAIL_API: BASE_URL + "/payment/sendPaymentSuccessEmail",
}

// COURSE ENDPOINTS
export const courseEndpoints = {
  GET_ALL_COURSE_API: BASE_URL + "/course/getAllCourses", // done
  COURSE_DETAILS_API: BASE_URL + "/course/getCourseDetails", // done
  EDIT_COURSE_API: BASE_URL + "/course/editCourse", // d
  COURSE_CATEGORIES_API: BASE_URL + "/course/getAllCategories", // d
  CREATE_COURSE_API: BASE_URL + "/course/createCourse", // done
  CREATE_SECTION_API: BASE_URL + "/course/addSection", // done
  CREATE_SUBSECTION_API: BASE_URL + "/course/addSubSection",// done
  UPDATE_SECTION_API: BASE_URL + "/course/updateSection", // done
  UPDATE_SUBSECTION_API: BASE_URL + "/course/updateSubSection", // d
  GET_ALL_INSTRUCTOR_COURSES_API: BASE_URL + "/course/getInstructorCourses",// d
  DELETE_SECTION_API: BASE_URL + "/course/deleteSection", // done
  DELETE_SUBSECTION_API: BASE_URL + "course/deleteSubSection", // d
  DELETE_COURSE_API: BASE_URL + "/course/deleteCourse", // d
  GET_FULL_COURSE_DETAILS_AUTHENTICATED:
    BASE_URL + "/course/getFullCourseDetails", // d
  LECTURE_COMPLETION_API: BASE_URL + "/course/updateCourseProgress", // d
  CREATE_RATING_API: BASE_URL + "/course/createRating", // d
}


// RATINGS AND REVIEWS
export const ratingsEndpoints = {
  REVIEWS_DETAILS_API: BASE_URL + "/course/getReviews", // d
  AVERAGERATING_API: BASE_URL + "/course/getAverageRating", // d
}

// CONTACT-US API
export const contactusEndpoint = {
  CONTACT_US_API: BASE_URL + "/reach/contact", // d
}

// SETTINGS PAGE API
export const settingsEndpoints = {
  UPDATE_DISPLAY_PICTURE_API: BASE_URL + "/profile/updateProfilePic",
  UPDATE_PROFILE_API: BASE_URL + "/profile/updateProfile",
  CHANGE_PASSWORD_API: BASE_URL + "/auth/changepassword",
  DELETE_PROFILE_API: BASE_URL + "/profile/deleteProfile",
  GET_INSTRUCTOR_DATA_API: BASE_URL + "/profile/instructorDashboard"
}

// CATALOG PAGE DATA
export const catalogData = {
  CATALOGPAGEDATA_API: BASE_URL + "/course/getCategoryPageDetails",
}

// Setting APIS
export const profileEndpoints = {
    UPDATE_PROFILE_PICTURE_API : BASE_URL + "/profile/updateProfilePic",
    GET_USER_ENROLLEDCOURSES_API : BASE_URL + "/profile/getUserEnrolledCourses"
}