import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import IconBtn from "../../../common/IconBtn";
import { FiUpload } from "react-icons/fi";
import { updateProfilePicture } from "../../../../services/operations/profileApi";
import toast from "react-hot-toast";

const ChangeProfilePicture = () => {

    const {token} = useSelector( (state) => state.auth);
    const {user} = useSelector( (state) => state.profile);
    const [imageFile, setImageFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const [previewSource, setPreviewSource] = useState(null);

    // to trigger the input from select button
    const fileInputRef = useRef();

    const handleClick = () => {
        // it triggers the input for image selection
        fileInputRef.current.click();
    }

    const onChangeHandeler = (e) => {

        const file = e.target.files[0];

        if(file){
            setImageFile(file);
            previewFile(file);
        }
    }

    const previewFile = (file) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            setPreviewSource(reader.result);
        }
    }

    const handleFileUpload = () => {
        try{
            if(!imageFile){
                toast.error("Select a File");
                return;
            }
            console.log("Uploading");
            setLoading(true);
            const formData = new FormData();
            formData.append("profilePic", imageFile);
            dispatch(updateProfilePicture(token, formData)).then( () => {
                setLoading(false);
                setImageFile(null);
            })
        }catch(error){
            console.log("Error in updating profile Picture:", error.message);
        }
    }

    useEffect( () => {
        if(imageFile){
            previewFile(imageFile);
        }
    }, [imageFile])

    return(
        <div className="flex items-center gap-x-4 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-8 px-12 text-richblack-5">
            <div>
                {
                    user?.image && 
                    <img
                        src={user?.image}
                        alt="Profile Picture"
                        className="aspect-square w-[78px] rounded-full object-cover"
                    />
                }
            </div>

            <div className="flex flex-col  gap-y-2">
                <p>Change Profile Picture</p>
                <div className="flex items-center gap-x-3">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={onChangeHandeler}
                        className="hidden"
                        accept="image/png, image/gif, image/jpeg, image/avif"
                    />
                    <button
                        onClick={handleClick}
                        disabled={loading}
                        className="cursor-pointer rounded-md bg-richblack-700 py-2 px-5 font-semibold text-richblack-50"
                    >Select</button>

                    <IconBtn
                        text={"Uploading"}
                        onclick={handleFileUpload}
                    >
                        {!loading && (
                        <FiUpload className="text-lg text-richblack-900" />
                        )}
                    </IconBtn>
                    
                    {
                        imageFile && <p className="text-[14px] mt-5 text-pink-300">{`${imageFile?.name} selected`}<sup>*</sup></p>
                    }

                </div> 
            </div>

        </div>
    )
}

export default ChangeProfilePicture;
