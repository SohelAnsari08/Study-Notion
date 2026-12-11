const Section = require("../models/Section");
const Course =  require("../models/Course");


// create section function handeler
exports.createSection = async(req, res) => {
    try{
        // data fetch
        const {sectionName, courseId} = req.body;
        
        // data validation
        if(!sectionName || !courseId){
            console.log("Missing Data");
            return res.status(400).json({
                success: false,
                message:"All fields required"
            });
        }

        //create a section
        const createSection = await Section.create(
            {sectionName:sectionName}
        )
        
        // update course with section objectID
        const updateCourse = await Course.findByIdAndUpdate(
            courseId,
            {
                $push:{
                    courseContent:createSection._id,
                }
            },
            {new: true},
        ).populate({
            path: "courseContent",
            populate: {
                path: "subSection",
                model: "SubSection"
            }
        }).exec();

        // send response
        return res.status(200).json({
            success: true,
            message:"Section created successfully",
            data: updateCourse
        });

    }catch(error){
        console.log("Error in creating the Section:",error);
        return res.status(500).json({
            success: false,
            message: "Error in creating the Section",
            error: error.message
        })
    }
}


// updating section function handeler
exports.updateSection = async(req, res) => {
    try{
        // data fetch
        const {sectionName, sectionId} = req.body;

        // data validation
        if(!sectionName || !sectionId){
            return res.status(400).json({
                success: false,
                message: "Missing Properties"
            });
        }

        // update section 
        const updateSection = await Section.findByIdAndUpdate(
            sectionId,
            {sectionName:sectionName},
            {new: true}
        )

        // send response
        return res.status(200).json({
            success: true,
            message: "Section updated successfully",
            data: updateSection
        });

    }catch(error){
        console.log("Error in Updating the Section:",error);
        return res.status(500).json({
            success: false,
            message: "Error in updating the Section",
            error: error.message
        })
    }
}


// deleting section function handeler
exports.deleteSection = async(req, res) => {
    try{
        // get ID: assuming that we are sending id in params
        const {sectionId} = req.body;

        //data validation
        if(!sectionId){
            return res.status(400).json({
                success: false,
                message: "Missing Properties"
            });
        }

        // HW:- also delete it from Course

        // delete section
        const deleteSection = await Section.findByIdAndDelete(
            sectionId
        )

        // send response
        return res.status(200).json({
            success: true,
            message: "Section deleted successfully"
        });

        

    }catch(error){
        console.log("Error in Deleting the Section:",error);
        return res.status(500).json({
            success: false,
            message: "Error in Deleting the Section",
            error: error.message
        })
    }
}

