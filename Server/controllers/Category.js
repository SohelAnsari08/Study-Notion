const Category = require("../models/Category");


// create a category
exports.createCategory = async (req, res) => {
    try{
        // fetch data
        const {name, description} = req.body;

        // data validation
        if(!name || !description){
            return res.status(400).json({
                success: false,
                message:"All data is required"
            })
        }

        //create an entry in DB
        const categoryDetails = await Category.create({name,description});
        console.log(categoryDetails);

        return res.status(200).json({
            success: true,
            message:"Successfully created a Category"
        })


    }catch(error){
        console.log("Error in creating a Category:", error);
        return res.status(500).json({
            success: false,
            message: `Error while creating Category: ${error.message}`
        })
    }
}

// get all category
exports.getAllCategory = async (req, res) => {
    try{
        const getAllCategory = await Category.find({}, {name:true, description:true});

        return res.status(200).json({
            success: true,
            message:"Successfully get All Category",
            getAllCategory,
        });


    } catch(error){
        console.log("Error getting all Category:",error);
        return res.status(500).json({
            success: false,
            message: `Error getting all Category: ${error.message}`
        })
    }
}

// category page details
exports.categoryPageDetails = async(req, res) => {
    try{
        // get categoryId
        const {categoryId} = req.body 

        // get courses for specified categoryId
        const selectedCourse = await Category.findById(categoryId)
                                        .populate("course")
                                        .exec();
        // validation
        if(!selectedCourse){
            console.log("DATA not found");
            return res.status(404).json({
                success:false,
                message:"Data not found"
            })
        }
         
        // get coursesfor different category
        const differentCategories = await Category.find({
            _id : {$ne : categoryId} 
        }).populate("course").exec(); 
                                        
        // Get top-selling courses across all categories
        const allCategories = await Category.find()
        .populate({
            path: "course",
            match: { status: "Published" },
        })
        .exec()
        const allCourses = allCategories.flatMap((category) => category.course)
        const mostSellingCourses = allCourses
        .sort((a, b) => b.sold - a.sold)
        .slice(0, 10)

        //send response
        return res.status(200).json({
            success:true,
            data:{
                selectedCourse,
                differentCategories,
                mostSellingCourses
            }
        })

    }catch(error){
        console.log("Error in categorty page Details: ",error);
        return res.status(500).json({
            success:false,
            message: "Error in categorty page Details" ,
            Error: error.message 
        });
    }
}



