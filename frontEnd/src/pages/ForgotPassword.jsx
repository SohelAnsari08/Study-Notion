import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getPasswordResetToken } from "../services/operations/authApi";

const ForgotPassword = () => {

    const [emailSent, setEmailSent] = useState(false);
    const [email, setEmail] = useState("");
    const {loading} = useSelector( (state) => state.auth);
    const dispatch = useDispatch();

    const handleOnSubmit = (e) => {
        e.preventDefault();
        dispatch(getPasswordResetToken(email, setEmailSent));
    }

    return(
        <div className="flex flex-col  justify-center items-center mt-[8rem]  text-richblack-25">
            {
                loading ? (
                    <div>Loading...</div>
                )
                :
                (
                    <div className="max-w-[500px] space-y-5 p-4 lg:p-8">

                        <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] text-richblack-5">
                            {
                                emailSent ? "Check Your Email" : "Reset Your Password"
                            }
                        </h1>

                        <p className="my-4 text-[1.125rem] leading-[1.625rem] text-richblack-100">
                            {
                                emailSent ? `We have sent the reset email to ${email}` : "Have no fear. We'll email you instructions to reset your password. If you dont have access to your email we can try account recovery"
                            }
                        </p>

                        <form
                            onSubmit={handleOnSubmit}
                            className="flex flex-col gap-5">
                            {
                                !emailSent && 
                                <label>
                                    <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                                        Email Address
                                        <sup className="text-pink-200">*</sup>
                                    </p>
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        value={email}
                                        onChange={ (e) => setEmail(e.target.value) }
                                        placeholder="Enter Your Mail"
                                        className="form-style w-full"
                                    />
                                </label> 
                            }

                            <button
                             type="submit"
                             className="mt-2 text-center font-bold text-[13px] sm:text-[16px] px-6 py-3 rounded-md
                                               bg-yellow-50 text-black shadow-[2px_2px_0px_0px_rgba(255,255,255,0.18)]">
                                {
                                    emailSent ? "Resend Mail": "Reset Password"
                                }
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

export default ForgotPassword;