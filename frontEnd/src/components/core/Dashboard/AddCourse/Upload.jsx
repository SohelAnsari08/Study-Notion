
import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { FiUploadCloud } from "react-icons/fi";

import "video-react/dist/video-react.css";
import { Player } from "video-react";

export default function Upload({
    name,
    label,
    register,
    setValue,
    errors,
    video = false,
    viewData = null,
    editData = null,
}) {
    const [selectedFile, setSelectedFile] = useState(null);

    const [previewSource, setPreviewSource] = useState(
        viewData || editData || ""
    );

    // Generate image/video preview
    const previewFile = (file) => {
        const reader = new FileReader();

        reader.readAsDataURL(file);

        reader.onloadend = () => {
            setPreviewSource(reader.result);
        };
    };

    // Handle selected file
    const onDrop = (acceptedFiles) => {
        const file = acceptedFiles[0];

        if (file) {
            setSelectedFile(file);
            previewFile(file);
        }
    };

    // React Dropzone configuration
    const {
        getRootProps,
        getInputProps,
        isDragActive,
        open,
    } = useDropzone({
        accept: !video
            ? {
                  "image/*": [".jpeg", ".jpg", ".png"],
              }
            : {
                  "video/*": [".mp4"],
              },
        onDrop,
        multiple: false,
        noClick: false,
        noKeyboard: false,
    });

    // Register field with React Hook Form
    useEffect(() => {
        register(name, {
            required: !editData && !viewData,
        });
    }, [register, name, editData, viewData]);

    // Store selected file in React Hook Form
    useEffect(() => {
        setValue(name, selectedFile, {
            shouldValidate: true,
            shouldDirty: true,
        });
    }, [selectedFile, setValue, name]);

    // Remove selected file
    const removeFile = () => {
        setSelectedFile(null);
        setPreviewSource("");
        setValue(name, null, {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    return (
        <div className="flex flex-col space-y-2">
            <label className="text-sm text-richblack-5" htmlFor={name}>
                {label}
                {!viewData && !editData && (
                    <sup className="text-pink-200">*</sup>
                )}
            </label>

            <div
                className={`${
                    isDragActive
                        ? "bg-richblack-600"
                        : "bg-richblack-700"
                } flex min-h-[250px] items-center justify-center rounded-md border-2 border-dotted border-richblack-500`}
            >
                {previewSource ? (
                    <div className="flex w-full flex-col p-6">
                        {!video ? (
                            <img
                                src={previewSource}
                                alt="Course thumbnail preview"
                                className="h-full max-h-[300px] w-full rounded-md object-cover"
                            />
                        ) : (
                            <Player
                                aspectRatio="16:9"
                                playsInline
                                src={previewSource}
                            />
                        )}

                        <div className="mt-4 flex justify-center gap-4">
                            <button
                                type="button"
                                onClick={open}
                                className="text-yellow-50 underline"
                            >
                                Change File
                            </button>

                            {!viewData && (
                                <button
                                    type="button"
                                    onClick={removeFile}
                                    className="text-richblack-400 underline"
                                >
                                    Remove
                                </button>
                            )}
                        </div>

                        {/* Hidden file input remains connected to Dropzone */}
                        <div className="hidden">
                            <input {...getInputProps()} />
                        </div>
                    </div>
                ) : (
                    <div
                        {...getRootProps()}
                        className="flex w-full cursor-pointer flex-col items-center p-6"
                    >
                        <input {...getInputProps()} />

                        <div className="grid aspect-square w-14 place-items-center rounded-full bg-pure-greys-800">
                            <FiUploadCloud className="text-2xl text-yellow-50" />
                        </div>

                        <p className="mt-2 max-w-[200px] text-center text-sm text-richblack-200">
                            Drag and drop an {video ? "video" : "image"},
                            or click to{" "}
                            <span className="font-semibold text-yellow-50">
                                Browse
                            </span>{" "}
                            a file
                        </p>

                        <ul className="mt-10 flex list-disc justify-between space-x-12 text-center text-xs text-richblack-200">
                            <li>Aspect ratio 16:9</li>
                            <li>Recommended size 1024x576</li>
                        </ul>
                    </div>
                )}
            </div>

            {errors[name] && (
                <span className="ml-2 text-xs tracking-wide text-pink-200">
                    {label} is required
                </span>
            )}
        </div>
    );
}
