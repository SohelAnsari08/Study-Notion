import toast from "react-hot-toast";
import { setLoading, setToken } from "../../slices/authSlice";
import { apiConnector } from "../apiConnector";
import { authEndpoints } from "../apis";
import { setUser } from "../../slices/profileSlice";


export function sendOtp(email, navigate){
    return async(dispatch) => {
        const toastId = toast.loading("Loading...");
        dispatch(setLoading(true));
        try{
            const response = await apiConnector("POST", authEndpoints.SENDOTP_API, {email,});
            
            // console.log("SENDOTP API RESPONSE:", response);

            if(!response.data.success){
                throw new Error(response.data.message);
            }

            toast.success("OTP Send Successfully");
            navigate("/verify-email");
        
        }catch(error){
            console.log("SENDTOTP API ERROR.......", error);
            toast.error("Could not send the OTP");
        } finally{
            dispatch(setLoading(false));
            toast.dismiss(toastId);
        }
    }
}

export function signUp(
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
    accountType,
    otp,
    navigate
){
    return async(dispatch) => {
        const toastId = toast.loading("Loading...");
        dispatch(setLoading(true));
        try{
            const response = await apiConnector("POST", authEndpoints.SIGNUP_API, {
                firstName,
                lastName,
                email,
                password,
                confirmPassword,
                accountType,
                otp
            });

            // console.log("SignUp_API Response:", response);

            if(!response.data.success){
                throw new Error(response.data.message);
            }

            toast.success("Signup Successfully");
            navigate("/login");

            return response;

        }catch(error){
            console.log("Error in SIGNUP_API:", error.message);
            toast.error("Could not Signup Now, try Later");
        }finally{
            dispatch(setLoading(false));
            toast.dismiss(toastId);
        }

    }
    
}

export function login(email, password, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))
    try {

      const response = await apiConnector("POST", authEndpoints.LOGIN_API, {
        email,
        password,
      })

    //   console.log("LOGIN API RESPONSE............", response)

      if (!response.data.success) {
        throw new Error(response.data.message)
      }

      toast.success("Login Successful")
      dispatch(setToken(response.data.token))
      const userImage = response.data?.user?.image
        ? response.data.user.image
        : `https://api.dicebear.com/5.x/initials/svg?seed=${response.data.user.firstName}${response.data.user.lastName}`
      dispatch(setUser({ ...response.data.user, image: userImage }))
      localStorage.setItem("token", JSON.stringify(response.data.token));
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/dashboard/my-profile");

    } catch (error) {
      console.log("LOGIN API ERROR............", error)
      toast.error("Login Failed")
    } finally{
        dispatch(setLoading(false))
        toast.dismiss(toastId)
    }
    
  }
}

export function logout(navigate) {
  return (dispatch) => {
    dispatch(setToken(null))
    dispatch(setUser(null))
    // dispatch(resetCart())
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    toast.success("Logged Out")
    navigate("/")
  }
}

export function getPasswordResetToken(email, setEmailSent){
    return async(dispatch) => {
     dispatch(setLoading(true));
     try{
        const response = await apiConnector("POST", authEndpoints.RESETPASSTOKEN_API, {email,});

        // console.log("Reset Password Token Response:", response);

        if(!response.data.success){
            throw new Error(response.data.message);
        }

        toast.success("Reset Email Sent");
        setEmailSent(true);

     }
     catch(error){
        console.log("Reset Password Token Error:", error.message);
        toast.error("Failed to sent Email, try later");
     } finally{
        dispatch(setLoading(false));
     }


    }
}

export function resetPassword(password, confirmPassword, token){
    return async(dispatch) => {
        dispatch(setLoading(true));
        try{
            const response = await apiConnector("POST", authEndpoints.RESETPASSWORD_API, {password, confirmPassword, token});

            // console.log("Reset Password:", response);

            if(!response.data.success){
                throw new Error(response.data.message);
            }

            toast.success("Password Change SuccessFully");
        }catch(error){
            console.log("Error in reset Password:", error.message);
            toast.error("Can't reset Password, try later");
        } finally{
            dispatch(setLoading(false));
        }
        
    }
}




