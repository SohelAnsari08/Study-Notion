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

            console.log("Response:", response);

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

export function getUserEnrolledCourses(token){
    return async() => {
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
            
            result = response.data.data;
        }catch(error){
            console.log("Error in Getting USER_ENROLLED_COURSES:", error.message);
            toast.error("Could Not Get Enrolled Courses");
        }finally{
            toast.dismiss(toasId);
            return result;
        }
    }
}
