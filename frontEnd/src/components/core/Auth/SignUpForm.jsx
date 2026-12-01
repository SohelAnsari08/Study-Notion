import React from 'react'
import {AiOutlineEye, AiOutlineEyeInvisible} from "react-icons/ai";
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-hot-toast'  
import { useDispatch } from 'react-redux';
import { sendOtp } from '../../../services/operations/authApi';
import { setSignupData } from '../../../slices/authSlice';

const SignUpForm = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [formData, setFormData]= useState({
            firstName:"",
            lastName:"",
            email: "", 
            password: "",
            confirmPassword:""
    })

    const [accountType, setAccountType] = useState("Student")

    function changeHandler(event){
        const {name,value} = event.target;

        setFormData( (prevData) => {
            return {
                ...prevData,
                [name] : value
            }
        });
    }

    const [showPassword, setShowPassword] = useState(false)
    const [cnfPassword, setcnfPassword] = useState(false);

    // form handeler on submit
    function submitHandler(event){
        event.preventDefault();
        if(formData.password !== formData.confirmPassword){
            toast.error("Password do not match");
            return;
        }
        const signupData = {
            ...formData,
            accountType
        }
        
        // set signupdata used after OTP
        dispatch(setSignupData(signupData));
        //API CALL FOR OTP
        dispatch(sendOtp(formData.email, navigate));

        // console.log(finalData)
    }

  return (
    <div>
        {/* student-Instructor tab */}
        <div className='flex  bg-[#2C333F] p-1 gap-x-1 my-4 rounded-full  max-w-max'>

            <button
                onClick={ () => setAccountType("Student")}
                className={`${accountType === "Student" ? "bg-[#000814] text-[#DBDDEA]" : "bg-transparent text-[#DBDDEA]"} py-1 px-5 rounded-full transition-all duration-200` }
            >
                Student
            </button>
            <button 
                onClick={() => setAccountType("Instructor")}
                className={`${accountType === "Instructor" ? "bg-[#000814] text-[#DBDDEA]" : "bg-transparent text-[#DBDDEA]"} py-2 px-5 rounded-full transition-all duration-200` }
            >
                Instructor
            </button>

        </div>

        <form onSubmit={submitHandler}>

            {/* first name and last name cont */}
            <div className='flex gap-x-4 w-full mt-2'>

                <label className='w-full'>
                    <p className='text-[0.875rem] text-[#DBDDEA] mb-1 leading-[1.375rem]'>
                        First Name<sup className='text-[#EF476F]'>*</sup>
                    </p>
                    <input
                        className='h-11 bg-[#2C333F] rounded-[0.5rem] text-[#DBDDEA] w-full p-[12px] outline-none'
                        required
                        type='text'
                        name='firstName'
                        value={formData.firstName}
                        onChange={changeHandler}
                        placeholder='Enter First Name'
                    />
                </label>

                <label className='w-full'>
                    <p className='text-[0.875rem] text-[#DBDDEA] mb-1 leading-[1.375rem]'>
                        Last Name<sup className='text-[#EF476F]'>*</sup>
                    </p>
                    <input
                        className='h-11 bg-[#2C333F] rounded-[0.5rem] text-[#DBDDEA] w-full p-[12px] outline-none'
                        required
                        type='text'
                        name='lastName'
                        value={formData.lastName}
                        onChange={changeHandler}
                        placeholder='Enter Last Name'
                    />
                </label>

            </div>

            {/* email */}
            <div className='mt-2'>
                <label className='w-full'>
                <p className='text-[0.875rem] text-[#DBDDEA] mb-1 leading-[1.375rem]'>
                    Email Address<sup className='text-[#EF476F]'>*</sup>
                </p>
                <input
                    className='bg-[#2C333F] h-11 rounded-[0.5rem] text-[#DBDDEA] w-full p-[12px] outline-none'
                    required
                    type='email'
                    name='email'
                    value = {formData.email}
                    onChange={changeHandler}
                    placeholder='Enter email address'
                />
                </label>
            </div>

            {/* createPassword and confirm password */}
            <div className='flex gap-x-4 w-full mt-2'>

                <label className='w-full relative'>
                    <p className='text-[0.875rem] text-[#DBDDEA] mb-1 leading-[1.375rem]'>
                        Create password<sup className='text-[#EF476F]'>*</sup>
                    </p>
                    <input
                        className='bg-[#2C333F] h-11 rounded-[0.5rem] text-[#DBDDEA] w-full p-[12px] outline-none'
                        required
                        type={showPassword ? ("text") : ("password") }
                        name='password'
                        value = {formData.password}
                        onChange={changeHandler}
                        placeholder='Enter Password'
                    />
                    <span 
                        className='absolute right-3 top-[38px] cursor-pointer'
                        onClick={() => setShowPassword((prev) => !prev)}>
                                    {
                                        showPassword ? (<AiOutlineEye fontSize={24} fill='#AFB2BF'  />)  : (<AiOutlineEyeInvisible fontSize={24} fill='#AFB2BF'  />)
                                    }

                    </span>
                </label>

                <label className='w-full relative'>
                    <p className='text-[0.875rem] text-[#DBDDEA] mb-1 leading-[1.375rem]'>
                        Confirm password<sup className='text-[#EF476F]'>*</sup>
                    </p>
                    <input
                        className='bg-[#2C333F] h-11 rounded-[0.5rem] text-[#DBDDEA] w-full p-[12px] outline-none'
                        required
                        type={cnfPassword ? ("text") : ("password") }
                        name='confirmPassword'
                        value = {formData.confirmPassword}
                        onChange={changeHandler}
                        placeholder='Confirm Password'
                    />
                    <span 
                        className='absolute right-3 top-[38px] cursor-pointer'
                        onClick={() => setcnfPassword((prev) => !prev)}>
                                    {
                                        cnfPassword ? (<AiOutlineEye fontSize={24} fill='#AFB2BF' />)  : (<AiOutlineEyeInvisible fontSize={24} fill='#AFB2BF'  />)
                                    }
                    </span>
                </label>



            </div>

            <button type='submit' className='bg-[#ffd60a] rounded-[8px] font-medium text-[#000814] px-[12px] py-[8px] mt-6 w-full ' >
                Create Account
            </button>

        </form>

    </div>
  )
}

export default SignUpForm;