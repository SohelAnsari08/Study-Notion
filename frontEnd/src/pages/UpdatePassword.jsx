import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {AiOutlineEye, AiOutlineEyeInvisible} from "react-icons/ai";
import { useLocation } from "react-router-dom";
import { resetPassword } from "../services/operations/authApi";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

const UpdatePassword = () => {
    const dispatch = useDispatch();
    const location = useLocation();
    const [showPassword1, setShowPassword1] = useState(false);
    const [showPassword2, setShowPassword2] = useState(false);
    const {loading} = useSelector( (state) => state.auth);
    const [formData, setFormData] = useState({
        password:"",
        confirmPassword:""
    })

    const {password, confirmPassword} = formData;

    const handleOnChange = (e) => {
        setFormData( (prev) => (
            {
                ...prev,
                [e.target.name] : e.target.value
            }
        ))
    }

    const handleOnSubmit = (e) => {
        e.preventDefault();
        const token = location.pathname.split('/').at(-1);
        dispatch(resetPassword(password,confirmPassword, token));
    }

    return(
        <div className="text-richblack-50 flex items-center mt-[8rem] justify-center">
            {
                loading ? 
                    (
                        <div>Loading...</div>
                    ) 
                    : 
                    (
                        <div className="lg:max-w-[500px]">

                            <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] text-richblack-5">Choose Your Password</h1>
                            <p className="my-4 text-[1.125rem] leading-[1.625rem] text-richblack-100">Almost done. Enter your new password and youre all set</p>
                            <form 
                                onSubmit={handleOnSubmit}
                                className="flex flex-col gap-5">

                                <label className="relative">

                                    <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                                        New Password
                                        <sup className="text-pink-200">*</sup>
                                    </p>
                                    <input
                                        required
                                        type={`${showPassword1 ? "text" : "password"}`}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleOnChange}
                                        placeholder="Enter Your New Password"
                                        className="form-style w-full"
                                    />

                                    <span 
                                        className='absolute right-3 top-[38px] cursor-pointer'
                                        onClick={() => setShowPassword1((prev) => !prev)}>
                                        {
                                            showPassword1 ? (<AiOutlineEye fontSize={24} fill='#AFB2BF' />)  : (<AiOutlineEyeInvisible fontSize={24} fill='#AFB2BF'  />)
                                        }
                                    </span>

                                </label> 

                                <label className="relative">
                                    <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                                        Confirm New Password
                                        <sup className="text-pink-200">*</sup>
                                    </p>
                                    <input
                                        required
                                        type={`${showPassword2 ? "text" : "password"}`}
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleOnChange}
                                        placeholder="Enter Your Confirm Password"
                                        className="form-style w-full"
                                    />

                                    <span 
                                        className='absolute right-3 top-[38px] cursor-pointer'
                                        onClick={() => setShowPassword2((prev) => !prev)}>
                                        {
                                            showPassword2 ? (<AiOutlineEye fontSize={24} fill='#AFB2BF' />)  : (<AiOutlineEyeInvisible fontSize={24} fill='#AFB2BF'  />)
                                        }
                                    </span>

                                </label> 

                                <button
                                type="submit"
                                className="mt-2 text-center font-bold text-[13px] sm:text-[16px] px-6 py-3 rounded-md
                                                bg-yellow-50 text-black shadow-[2px_2px_0px_0px_rgba(255,255,255,0.18)]">
                                    Reset Password
                                </button>

                            </form>

                            <div>
                                <Link to="/login">
                                    <div className="flex items-center gap-2 text-[16px] font-light mt-3">
                                        <FaArrowLeft/>
                                        <p>Back To login</p>
                                    </div>
            
                                </Link>
                            </div>
                        
                        </div>
                    )
            }
        </div>
    )
}

export default UpdatePassword;

