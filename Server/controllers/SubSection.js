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
            console.log("Missing Data");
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
exports.updateSubSection = async (req, res) => {
    try {
        const {
            title,
            description,
            timeDuration,
            subSectionId
        } = req.body;

        if (!subSectionId || !title || !timeDuration || !description) {
            return res.status(400).json({
                success: false,
                message: "Missing fields"
            });
        }

        const updateData = {
            title,
            description,
            timeDuration
        };

        // Upload a new video only if provided
        const video = req.files?.videoFile;

        if (video) {
            const videoDetails = await uploadImageToCloudinary(
                video,
                process.env.FOLDER_NAME
            );

            updateData.videoUrl = videoDetails.secure_url;
        }

        const updatedSubSection = await SubSection.findByIdAndUpdate(
            subSectionId,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedSubSection) {
            return res.status(404).json({
                success: false,
                message: "SubSection not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "SubSection updated successfully",
            data: updatedSubSection
        });

    } catch (error) {
        console.log("Error in Updating SubSection:", error);

        return res.status(500).json({
            success: false,
            message: "Error in Updating SubSection",
            error: error.message
        });
    }
};


// delete subsection function handeler
exports.deleteSubSection = async (req, res) => {
    try {
        const { subSectionId, sectionId } = req.body;

        if (!subSectionId || !sectionId) {
            return res.status(400).json({
                success: false,
                message: "Missing Details"
            });
        }

        await SubSection.findByIdAndDelete(subSectionId);

        const updatedSection = await Section.findByIdAndUpdate(
            sectionId,
            {
                $pull: {
                    subSection: subSectionId
                }
            },
            { new: true }
        ).populate("subSection");

        if (!updatedSection) {
            return res.status(404).json({
                success: false,
                message: "Section not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "SubSection deleted successfully",
            data: updatedSection
        });

    } catch (error) {
        console.log("Error in Deleting SubSection:", error);

        return res.status(500).json({
            success: false,
            message: "Error in Deleting SubSection",
            error: error.message
        });
    }
};

