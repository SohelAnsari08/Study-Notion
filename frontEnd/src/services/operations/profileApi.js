import toast from "react-hot-toast"
import { apiConnector } from "../apiConnector"
import { profileEndpoints } from "../apis"
import {setUser} from "../../slices/profileSlice"


export function updateProfilePicture(token, formData){
    return async (dispatch) => {
        const toasId = toast.loading("Loading...")
        try{

            const response = await apiConnector(
                "PUT",
                profileEndpoints.UPDATE_PROFILE_PICTURE_API,
                formData,
                {
                    "Content-Type": "multipart/form-data",
                    Authorization : `Bearer ${token}`
                }

            )

            // console.log("Response:", response);

            if(!response.data.success){
                throw new Error(response.data.message);
            }

            toast.success("Profile picture Updated");
            dispatch(setUser(response.data.data));

        }catch(error){
            console.log("Error in Updating Profile Picture:", error.message);
            toast.error("Failed to Update Profile Picture....Try Later");
        }finally{
            toast.dismiss(toasId);
        }
    } 
}

export async function getUserEnrolledCourses(token){
        // console.log("Started");
        const toasId = toast.loading("Loading");
        let result = [];
        try{

            const response = await apiConnector(
                "GET",
                profileEndpoints.GET_USER_ENROLLEDCOURSES_API,
                null,
                {
                    Authorization : `Bearer ${token}`
                }
            )
            
            // console.log("GET_USER_ENROLLEDCOURSES_API response:", response)

            if(!response.data.success){
                throw new Error(response.data.message);
            }
            // console.log("result:",response.data.data.courses);
            result = response.data.data.courses;
        }catch(error){
            console.log("Error in Getting USER_ENROLLED_COURSES:", error.message);
            toast.error("Could Not Get Enrolled Courses");
        }finally{
            toast.dismiss(toasId);
            // console.log("result:",result);
            return result;
        }
    
}

export async function getInstructorData(token){
    const toasId = toast.loading("Loading....");
    let result = [];
    try{

        const response = await apiConnector(
            "GET",
            profileEndpoints.GET_USER_ENROLLEDCOURSES_API,
            null,
            {
                Authorization : `Bearer ${token}`
            }
        )
        // console.log("GET-INSTRUCTORDATA API RESPONSE.....:",response);
        if(!response)
            throw new Error("error in getIntructor API");
        
        // console.log(response?.data?.data?.courses);

        result = response?.data?.data?.courses;
        
    }catch(error){
        console.log("GetIntructorData API Error.....",error.message);
        toast.error(error.message);
    }finally{
        toast.dismiss(toasId);
        return result;
    }
}
