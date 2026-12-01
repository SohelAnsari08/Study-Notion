import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router';
import {AiOutlineEye, AiOutlineEyeInvisible} from "react-icons/ai";
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../../services/operations/authApi';

const LoginForm = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {loading} = useSelector( (state) => state.auth);

    const [formData, setFormData]= useState(
        {email: "", password: ""}
    )

    const [showPassword, setShowPassword] = useState(false)

    function changeHandler(event){
        const {name,value} = event.target;

        setFormData( (prevData) => {
            return {
                ...prevData,
                [name] : value
            }
        });
    }

    const {email, password} = formData;
    function submitHandeler(event){
        event.preventDefault();
        
        dispatch(login(email, password, navigate));
        
    }


  return (
    <div>
        {
            loading ? 
            (
                <div>Loading....</div>
            ) 
            :
            (
                <form onSubmit={submitHandeler} className='flex flex-col w-full gap-y-4 mt-6' >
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

                <label className='w-full relative'>
                    <p className='text-[0.875rem] text-[#DBDDEA] mb-1 leading-[1.375rem]'>
                        Password<sup className='text-[#EF476F]'>*</sup>
                    </p>
                    <input
                        className='bg-[#2C333F] h-11 rounded-[0.5rem] text-[#DBDDEA] w-full p-[12px] outline-none'
                        required
                        type={showPassword ? ("text") : ("password")}
                        name='password'
                        value = {formData.password}
                        onChange={changeHandler}
                        placeholder='Enter Password'
                    />

                    <span 
                        className='absolute right-3 top-[38px] cursor-pointer'
                        onClick={() => setShowPassword((prev) => !prev)}>
                        {
                            showPassword ? (<AiOutlineEye fontSize={24} fill='#AFB2BF' />)  : (<AiOutlineEyeInvisible fontSize={24} fill='#AFB2BF'  />)
                        }
                    </span>

                    <Link to="/forgot-password">
                        <p className='text-xs mt-1 text-[#47a5c5] text-right'>
                            Forget Password?
                        </p>
                    </Link>

                </label>

                <button 
                    type='submit'
                    className='bg-[#ffd60a] rounded-[8px] font-medium text-[#000814] px-[12px] py-[8px] mt-6 '>
                    Log in
                </button>
                
            </form>
            )
        }
    </div>
    
  )
}

export default LoginForm;