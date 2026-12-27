import { useEffect, useState } from "react";
import OtpInput from "react-otp-input";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import {FaArrowLeft} from "react-icons/fa";
import { signUp, sendOtp } from "../services/operations/authApi";
import { FaClockRotateLeft } from "react-icons/fa6";

const VerifyEmail = () => {

    const [otp, setOtp] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {signupData, loading} = useSelector( (state) => state.auth);

    useEffect( () => {
        if(!signupData){
            navigate("/signup")
        }
        // console.log("signupData:",signupData);
    }, [signupData,navigate]);

    const handleOnSubmit = (e) => {
        e.preventDefault();

        const {
            accountType,
            firstName,
            lastName,
            email,
            password,
            confirmPassword
        } = signupData;

        // console.log("AccountType verify Email:",accountType);
        dispatch(signUp(
            firstName,      
            lastName,       
            email,          
            password,       
            confirmPassword,
            accountType,    
            otp,            
            navigate        
        ));


    }

    return(
        <div className="flex justify-center items-center text-richblack-50  mt-[12rem] space-y-6">
            {
                loading ? 
                (
                    <div>
                        Loading...
                    </div>
                ) : 
                (
                    <div className="max-w-[500px]">
                        <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] text-richblack-5">Verify Email</h1>
                        <p className="my-4 text-[1.125rem] leading-[1.625rem] text-richblack-100">A verification code has been sent to you. Enter the <br/> code below</p>
                        <form onSubmit={handleOnSubmit} >
                            <OtpInput
                                value={otp}
                                onChange={setOtp}
                                numInputs={6}
                                renderInput={(props) => (
                                    <input
                                    {...props}
                                    placeholder="-"
                                    style={{
                                        boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                                    }}
                                    className="w-[48px] lg:w-[60px] border-0 bg-richblack-800 rounded-[0.5rem] text-white aspect-square text-center focus:border-0 focus:outline-2 focus:outline-yellow-50"
                                    />
                                )}
                                containerStyle={{
                                    justifyContent: "space-between",
                                    gap: "0 6px",
                                }}
                                />

                            <button 
                                className="w-full mt-6 text-center font-bold text-[13px] sm:text-[16px] px-6 py-3 rounded-md
                                                bg-yellow-50 text-black shadow-[2px_2px_0px_0px_rgba(255,255,255,0.18)]"
                                type="submit" 
                            >
                                Verify Email
                            </button>

                        </form>

                        <div className="flex justify-between items-center">
                            <div>
                                <Link to="/login">
                                    <div className="flex items-center gap-2 text-[16px] font-light mt-3">
                                        <FaArrowLeft/>
                                        <p>Back To login</p>
                                    </div>
            
                                </Link>
                            </div>

                            <button onClick={ () => dispatch(sendOtp(signupData.email, navigate))} className="flex items-center gap-2 text-[16px] text-blue-100 font-light mt-3">
                                <FaClockRotateLeft/>
                                <p>Resend it</p>
                            </button>

                        </div>

                    
                    </div>
                )
            }
        </div>
    )
}

export default VerifyEmail;

