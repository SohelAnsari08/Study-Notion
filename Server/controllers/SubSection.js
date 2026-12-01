const SubSection = require("../models/SubSection");
const Section = require("../models/Section");
const { uploadImageToCloudinary } = require("../utils/imageUploader");


// create a  sub section function handeler
exports.createSubSection = async(req, res) => {
    try{
        // data fetch from req body
        const {sectionId,title,timeDuration,description} = req.body;

        // extract video
        const video = req.files.videoFile;
        // validation
        if(!sectionId || !title || !timeDuration || !description || !video){
            return res.status(400).json({
                success: false,
                message:"Missing fields"
            })
        }

        // upload video to cloudinary
        const videoUpload = await uploadImageToCloudinary(video,process.env.FOLDER_NAME);
        
        //create entry in DB
        const subSectionDetails = await SubSection.create({
            title:title,
            timeDuration: timeDuration,
            description: description,
            videoUrl:videoUpload.secure_url,
        });

        // update the subSection ID of section model
        const updateSection = await Section.findByIdAndUpdate(
            sectionId,
            {
                $push:{
                    subSection: subSectionDetails._id,
                }
            },
            {new:true}

        ).populate("subSection").exec();

        // send response
        return res.status(200).json({
            success: true,
            message: "SubSection created successfully",
            data: updateSection
        })

    }catch(error){
        console.log("Error in Creating the SubSection:",error);
        return res.status(500).json({
            success: false,
            message: "Error in Creating the SubSection",
            error: error.message
        })
    }
}

// update subsection function handeler
exports.updateSubSection = async(req, res) => {
    try{
        // data fetch
        const {title,description,timeDuration,subSectionId} = req.body;

        // fetch video
        const video = req.files.videoFile;

        // upload video to cloudinary
        const videoDetails = await uploadImageToCloudinary(video, process.env.FOLDER_NAME);

        // validation
        if(!subSectionId || !title || !timeDuration || !description){
            return res.status(400).json({
                success: false,
                message:"Missing fields"
            })
        }
        // update in DB
        const updatedSubSection = await SubSection.findByIdAndUpdate(
            subSectionId,
            {
                title:title,
                timeDuration: timeDuration,
                description: description,
                // videoUrl:videoDetails.secure_url,
            },
            {new: true}
        );

        // send response
        return res.status(200).json({
            success: true,
            message: "Updated the subsection successfully",
            data: updatedSubSection
        })

    }catch(error){
        console.log("Error in Updating the SubSection:",error);
        return res.status(500).json({
            success: false,
            message: "Error in Updating the SubSection",
            error: error.message
        })
    }
}

// delete subsection function handeler
exports.deleteSubSection = async(req, res) => {
    try{
        // data fetch
        const {subSectionId} = req.body;
        console.log("subSectionId:",subSectionId);
        // validation
        if(!subSectionId){
            return res.status(400).json({
                success: false,
                message:"Missing Details"
            })
        }

        // HW: also delete it from section 

        // delete from DB
        const subSectionDetails = await SubSection.findByIdAndDelete(subSectionId);

        // send response
        return res.status(200).json({
            success: true,
            message: "SubSection deleted successfully"
        });


    }catch(error){
        console.log("Error in Deleting the SubSection:",error);
        return res.status(500).json({
            success: false,
            message: "Error in Deleting the SubSection",
            error: error.message
        })
    }
}
