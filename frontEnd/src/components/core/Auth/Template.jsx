import React from 'react'
import frameImage from "../../../assets/Images/frame.png";
import SignUpForm from './SignUpForm';
import LoginForm from './LoginForm';
import { FcGoogle } from 'react-icons/fc'

const Template = ({title, desc1, desc2, image, formtype}) => {
  return (
    <div className='flex justify-between w-[70%]  max-w-[1160px] py-5 mt-[6rem] mx-auto md:mx-auto'>

        <div className='relative w-11/12 max-w-[450px]'>
            <h1 className='text-white font-semibold text-[1.875rem] leading-[2.375rem] '>{title}</h1>

            <p className='text-[1.125rem] leading-[1.625rem] mt-4'>
                <span className='text-[#DBDDEA]'>{desc1}</span><br/>
                <span className='italic text-[#47a5c5]'>{desc2}</span>
            </p>

            {
                formtype === "signup" ?
                (<SignUpForm/>) : (<LoginForm/>)
            }

            <div className='flex items-center w-full my-4 gap-x-2'>
                <div className='h-[1px] w-full bg-[#2c333f]'></div>
                <div className='font-medium leading-[1rem] text-[#2c333f]'>OR</div>
                <div className='h-[1px] w-full bg-[#2c333f]'></div>
            </div>

            <button className='w-full flex justify-center items-center rounded-[8px] font-medium text-[#DBDDEA] border border-[#2c333f] px-[12px] py-[8px] gap-x-2 mt-6 '>
                <FcGoogle/>
                <p>Sign Up with Google</p>
            </button>
        </div>

        <div className='relative w-11/12 max-w-[450px]'>
            <img 
             src={frameImage} 
             alt='Pattern'
             width={558}
             height={504}
             loading='lazy'
             className='mt-7'
            />

            <img 
             src={image} 
             alt='Studentss'
             width={558}
             height={504}
             loading='lazy'
             className='absolute -top-4 right-4 mt-7'
            />
            
        </div>

    </div>
  )
}

export default Template;