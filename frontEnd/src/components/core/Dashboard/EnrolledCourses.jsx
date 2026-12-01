import { useSelector } from "react-redux";
import { getUserEnrolledCourses } from "../../../services/operations/profileApi";
import { useEffect, useState } from "react";
import ProgressBar from "@ramonak/react-progress-bar";

const EnrolledCourses = () => {

    const {token} = useSelector( (state) => state.auth);

    const [enrolledCourses, setEnrolledCourses] = useState(null);


    const getEnrolledCourses = async() => {
        try{
            const response = await getUserEnrolledCourses(token);
            setEnrolledCourses(response);
        }catch(error){
            console.log("Error in getting Enrolled Courses:", error.message);
        }
    }

    useEffect( () => {
        getEnrolledCourses();
    }, []);

    return(
        <div className="text-richblack-5">
            <h1>Enrolled Courses</h1>
            {
                !enrolledCourses ? 
                (
                    <div>Loading...</div>
                ) : !enrolledCourses.length ? (
                    <p>You have not Enrolled in any Course Yet</p>
                ) : 
                (
                    <div>

                        <div>
                            <p>Course Name</p>
                            <p>Durations</p>
                            <p>Progress</p>
                        </div>

                        {/* Cards */}
                        {
                            enrolledCourses.map( (course, index) => {
                                return (
                                    <div>
                                        <div>
                                            <img src={course.thumnail} />
                                            <div>
                                                <p>{course.courseName}</p>
                                                <p>{course.courseDescription}</p>
                                            </div>
                                        </div>

                                        <div>
                                            {course?.totalDuration}
                                        </div>

                                        <div>
                                            <p>Progress: {course.progressPercentage || 0}%</p>
                                            <ProgressBar
                                                completed={course.progressPercentage || 0}
                                                height="8px"
                                                isLabelVisible={false}
                                            />
                                        </div>

                                    </div>
                                )
                            })
                        }

                    </div>
                )
                
            }
        </div>
    )
}

export default EnrolledCourses;


