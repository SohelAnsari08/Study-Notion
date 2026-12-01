import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import IconBtn from "../../../common/IconBtn";

const genders = ["Male", "Female", "Non-Binary", "Prefer not to say", "Other"]

const ProfileInformation = () => {

    const {user} = useSelector( (state) => state.profile);
    const navigate= useNavigate();

    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm();

    const submitProfileForm = (e) => {
        e.peventDefault();
    }

    return(
        <>
            {/* <p className="text-lg font-semibold text-richblack-5">Profile Information</p> */}
            <form onSubmit={handleSubmit(submitProfileForm)}>
                
                <div className="my-10 text-richblack-5 flex flex-col gap-y-6 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-8 px-12">
                    <p className="text-lg font-semibold text-richblack-5">Profile Information</p>
                    <div className="flex lg:flex-col gap-5">

                        {/* firstName and LastName */}
                        <div className="flex w-full gap-x-5 ">
                            <div className="flex flex-col gap-2 lg:w-[48%]">
                                <label htmlFor="firstName" className="lable-style">
                                    First Name
                                </label>
                                <input 
                                    type="text"
                                    name="firstName"
                                    id="firstName"
                                    placeholder="Enter Your First Name"
                                    className="form-style"
                                    {...register("firstName", {required:true})}
                                    defaultValue={user?.firstName}
                                />
                                {
                                    errors.firstName && (
                                        <span className="-mt-1 text-[12px] text-yellow-100">
                                            Please Enter Your FirstName
                                        </span>
                                    )
                                }
                            </div>

                            <div className="flex flex-col gap-2 lg:w-[48%]">
                                <label htmlFor="lastName" className="lable-style">Last Name</label>
                                <input 
                                    type="text"
                                    name="lastName"
                                    id="lastName"
                                    placeholder="Enter your Last name"
                                    className="form-style"
                                    {...register("lastName", {required:true})}
                                    defaultValue={user?.lastName}
                                />
                                {
                                    errors.lastName && (
                                        <span className="-mt-1 text-[12px] text-yellow-100">
                                            Please Enter Your lastName
                                        </span>
                                    )
                                }
                            </div>
                        </div>

                        {/* DOB and Gender */}
                        <div className="flex w-full gap-x-5 ">

                            <div className="flex flex-col gap-2 lg:w-[48%]">
                                <label htmlFor="DOB" className="lable-style">Date of Birth</label>
                                <input
                                    type="date"
                                    name="DOB"
                                    id="DOB"
                                    className="form-style"
                                    placeholder="DD/MM/YYYY"
                                    {...register("DOB",{
                                        required:{
                                            value:true,
                                            message:"Enter Your DOB"
                                        },
                                        max:{
                                            value: new Date().toISOString().split("T")[0],
                                            message: "DOB cannnot be in future"
                                        }
                                    })}
                                    defaultValue={user?.additionalDetails?.dateOfBirth}
                                />
                                {
                                    errors.DOB && (
                                        <span className="-mt-1 text-[12px] text-yellow-100">
                                            {errors.DOB.message}
                                        </span>
                                    )
                                }
                            </div>
                            
                            <div className="flex flex-col gap-2 lg:w-[48%]">
                                <label htmlFor="gender" className="lable-style">Gender</label>
                                <div>
                                    <select
                                        typeof="text"
                                        name="gender"
                                        id="gender"
                                        className="form-style"
                                        {...register("gender", {required:true})}
                                        defaultValue={user?.additionalDetails?.gender}
                                    >
                                        {
                                            genders.map( (gender, index) => (
                                                <option key={index}>
                                                    {gender}
                                                </option>
                                            ))
                                        }
                                    </select>
                                    {
                                        errors.gender && (
                                            <span className="-mt-1 text-[12px] text-yellow-100">
                                                Please Select Your Gender
                                            </span>
                                        )
                                    }
                                </div>
                            </div>

                        </div>

                        {/* Contact and about */}
                        <div className="flex w-full gap-x-5 ">
                            <div className="flex flex-col gap-2 lg:w-[48%]">
                                <label htmlFor="contactNumber" className="lable-style">
                                    Contact Number
                                </label>
                                <input
                                    type="tel"
                                    name="contactNumber"
                                    id="contactNumber"
                                    placeholder="Enter Contact Number"
                                    className="form-style"
                                    {...register("contactNumber", {
                                    required: {
                                        value: true,
                                        message: "Please enter your Contact Number.",
                                    },
                                    maxLength: { value: 12, message: "Invalid Contact Number" },
                                    minLength: { value: 10, message: "Invalid Contact Number" },
                                    })}
                                    defaultValue={user?.additionalDetails?.contactNumber}
                                />
                                {errors.contactNumber && (
                                    <span className="-mt-1 text-[12px] text-yellow-100">
                                    {errors.contactNumber.message}
                                    </span>
                                )}                    
                            </div>

                            <div className="flex flex-col gap-2 lg:w-[48%]">
                                <label htmlFor="about" className="lable-style">
                                    About
                                </label>
                                <input
                                    type="text"
                                    name="about"
                                    id="about"
                                    placeholder="Enter Bio Details"
                                    className="form-style"
                                    {...register("about", { required: true })}
                                    defaultValue={user?.additionalDetails?.about}
                                />
                                {errors.about && (
                                    <span className="-mt-1 text-[12px] text-yellow-100">
                                    Please enter your About.
                                    </span>
                                )}
                            </div>

                        </div>

                    </div>
                </div>
                
            
                {/* cancle and save btn */}
                <div className="flex flex-row gap-3 justify-end">
                    <button
                        onClick={ () => navigate("/dashboard/my-profile")}
                        className="cursor-pointer rounded-md bg-richblack-700 py-2 px-5 font-semibold text-richblack-50"
                    >
                        Cancle
                    </button>
                    <IconBtn type="submit" text="Save"/>
                </div>

            </form>
        </>
    )
}

export default ProfileInformation;

