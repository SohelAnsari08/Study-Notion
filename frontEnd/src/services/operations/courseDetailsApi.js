import { apiConnector } from "../apiConnector"
import { categories } from "../apis"
import toast from "react-hot-toast";

// fetch all available course categories
export const fetchCourseCategories = async() => {
    let result = [];
    try{
        const response = await apiConnector(
            "GET",
            categories.CATEGORIES_API
        );

        // console.log("Course CATEGORIES_API response:", response);

        if(!response.data.success){
            throw new Error(response.data.message);
        }

        result = response.data.getAllCategory;

    }catch(error){
        console.log("Course CCATEGORIES_API error:", error.message);
        toast.error(error.message);
    }finally{
        return result
    }
}
