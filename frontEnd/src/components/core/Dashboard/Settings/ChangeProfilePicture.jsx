
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import IconBtn from "../../../common/IconBtn";
import { FiUpload } from "react-icons/fi";
import { updateProfilePicture } from "../../../../services/operations/profileApi";
import toast from "react-hot-toast";

const ChangeProfilePicture = () => {
    const { token } = useSelector((state) => state.auth);
    const { user } = useSelector((state) => state.profile);

    const [imageFile, setImageFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();
    const fileInputRef = useRef(null);

    const handleClick = () => {
        fileInputRef.current.click();
    };

    const onChangeHandeler = (e) => {
        const file = e.target.files[0];

        if (file) {
            setImageFile(file);
        }
    };

    const handleFileUpload = async () => {
        if (!imageFile) {
            toast.error("Select a File");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();
            formData.append("profilePic", imageFile);

            await dispatch(updateProfilePicture(token, formData));

            setImageFile(null);
            fileInputRef.current.value = "";
        } catch (error) {
            console.log("Error in updating profile picture:", error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center gap-x-4 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-8 px-12 text-richblack-5">
            <div>
                {user?.image && (
                    <img
                        src={user.image}
                        alt="User avatar"
                        className="aspect-square w-[78px] rounded-full object-cover"
                    />
                )}
            </div>

            <div className="flex flex-col gap-y-2">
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
                    >
                        Select
                    </button>

                    <IconBtn
                        text={loading ? "Uploading..." : "Upload"}
                        onclick={handleFileUpload}
                    >
                        {!loading && (
                            <FiUpload className="text-lg text-richblack-900" />
                        )}
                    </IconBtn>

                    {imageFile && (
                        <p className="text-[14px] mt-5 text-pink-300">
                            {imageFile.name} selected<sup>*</sup>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChangeProfilePicture;
