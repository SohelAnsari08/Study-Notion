import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { apiConnector } from "../../../services/apiConnector";
import CountryCode from "../../../data/countrycode.json";

const ContactUsForm = () => {

    const [loading, setLoading] = useState(false);
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors, isSubmitSuccessful}
    } = useForm();

    const submitContactForm = async(data) => {
        console.log("Logging Data:", data);
        try{
            setLoading(true);
            // const response = await apiConnector("POST",);
            const response = {status: "OK"};
            console.log("Logging Response:", response);
            setLoading(false);
        }catch(error){
            console.log("Error:", error.message);
            setLoading(false);
        }
    }

    useEffect( () => {
        if(isSubmitSuccessful){
            reset({
                email:"",
                firstName:"",
                lastName:"",
                message:"",
                phoneNo:"",
            })
        }
    },[reset, isSubmitSuccessful])

    return(
        <form onSubmit={handleSubmit(submitContactForm)} className="flex flex-col gap-10">

            <div className="flex flex-col gap-8">


                <div className="flex gap-6">

                    {/* FirstName */}
                    <div className="flex flex-col gap-2 justify-center">
                        <label className="lable-style" htmlFor="firstName">First Name</label>
                        <input
                            className="form-style"
                            type="text"
                            name="firstName"
                            id="firstName"
                            placeholder="Enter Your Name"
                            {...register("firstName", {required: true})}
                        />
                        {
                            errors.firstName && (
                                <span>
                                    Please enter Your name
                                </span>
                            )
                        }
                    </div>

                    {/* lastName */}
                    <div className="flex flex-col gap-2 justify-center">
                        <label className="lable-style"  htmlFor="lastName">Last Name</label>
                        <input
                            className="form-style"
                            type="text"
                            name="lastName"
                            id="lastName"
                            placeholder="Enter Your Name"
                            {...register("lastName")}
                        />
                    </div>
                    
                </div>
                

                {/* Email */}
                <div className="flex flex-col gap-2 justify-center">
                    <label className="lable-style"  htmlFor="email">Email Address</label>
                    <input
                        className="form-style"
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Enter Your Email"
                        {...register("email", {required: true})}
                    />
                    {
                        errors.email && (
                            <span>
                                Please enter Your name
                            </span>
                        )
                    }
                </div>

                {/* Phn No */}
                <div className="flex flex-col gap-2 justify-center">
                    <label className="lable-style"  htmlFor="phnNumber">Phone Number</label>
                    
                    <div className="flex items-center gap-5">
                        {/* Drop down */}
                        <div className="flex w-[81px] flex-col gap-2">
                            <select
                                className="form-style"
                                name="dropdown"
                                id="dropdown"
                                {...register("countryCode", {required:true})}
                            >
                                {
                                    CountryCode.map( (element, index) => {
                                        return (
                                            <option key={index} value={element.code}>
                                                {element.code} - {element.country}
                                            </option>
                                        )
                                    })
                                }
                            </select>
                        </div>

                        {/* number */}
                        <input
                            className="form-style w-full"
                            type="number"
                            name="phnNumber"
                            id="phnNumber"
                            placeholder="12345-67810"
                            {...register("phnNumber", 
                                {
                                    required:{value: true, message:"Please enter phone Number"},
                                    maxLength:{value: 10, message:"Please enter valid number"},
                                    minLength: {value:8, message:"Please enter valid number"}
                                }
                            )}
                        />

                    </div>

                    {
                        errors.message && (
                            <span>
                                {errors.phoneNo.message}
                            </span>
                        )
                    }

                </div>

                {/* Message */}
                <div className="flex flex-col gap-2 justify-center">
                    <label className="lable-style"  htmlFor="message">Message</label>
                    <textarea
                        className="form-style"
                        cols={30}
                        rows={7}
                        name="message"
                        id="message"
                        placeholder="Enter Your Message here"
                        {...register("message", {required: true})}
                    />
                    {
                        errors.message && (
                            <span>
                                Please enter your message.
                            </span>
                        )
                    }
                </div>
                

            </div>

            <button 
                type="submit"
                className="rounded-md bg-yellow-50 px-6 py-3 text-center text-[13px] font-bold text-black shadow-[2px_2px_0px_0px_rgba(255,255,255,0.18)]
                transition-all duration-200 hover:scale-95 hover:shadow-none disabled:bg-richblack-500 sm:text-[16px] "
            >
                Send Message
            </button>

        </form>
    )
}


export default ContactUsForm;