import { apiConnector } from "../apiConnector";
import { studentEndpoints } from "../apis";
import toast from "react-hot-toast";
import rzpLogo from "../../assets/Logo/rzp_logo.png"
import { setPaymentLoading } from "../../slices/courseSlice";
import { resetCart } from "../../slices/cartSlice";
const {COURSE_PAYMENT_API,COURSE_VERIFY_API,
    SEND_PAYMENT_SUCCESS_EMAIL_API
} = studentEndpoints;

function loadScript(src){
    return new Promise( (resolve) => {
        const script = document.createElement("script");
        script.src = src;
        
        script.onload = () => {
            resolve(true);
        }

        script.onerror = () => {
            resolve(false);
        }

        document.body.appendChild(script);
    } )
}

export async function BuyCourse(token,courses,userDetails,navigate,dispatch) {
    const toastId = toast.loading("Loading...");
    try{
        // load the script
        const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
        console.log("Script started",res);
        if(!res){
            toast.error("Razorpay SDK failed to load");
            return;
        }

        // iniatiate the order
        const orderResponse = await apiConnector(
            "POST",
            COURSE_PAYMENT_API,
            {courses},
            {
                Authorization: `Bearer ${token}`
            }
        )
        // console.log('orderResponse:',orderResponse);
        if(!orderResponse || !orderResponse?.data?.success){
            throw new Error("Payment Failed" || orderResponse?.data?.message);
        }
        console.log("orderresponse:",orderResponse);
        const option = {
            key: process.env.REACT_APP_RAZORPAY_KEY,
            currency:orderResponse.data.paymentResponse.currency,
            amount:`${orderResponse.data.paymentResponse.amount}`,
            order_id:orderResponse.data.paymentResponse.id,
            name:'StudyNotion',
            description:"Thankyou for purchasing the Course",
            image:rzpLogo,
            prefill:{
                name: `${userDetails.firstName}`,
                email: userDetails.email
            },
            handler: function(response){
                //verify Payment
                verifyPayment({...response,courses},token,navigate,dispatch);
                console.log("Payment verified");
                // send succesfull wala mail
                sendPaymentSuccessEmail(response,orderResponse?.data?.paymentResponse?.amount, token);
                console.log("Mail sended");
            },
        }
        
        const paymentObject = new window.Razorpay(option);

        paymentObject.open();
        paymentObject.on("payment failed", function(response){
          toast.error("Payment Failed");
          console.log(response.error);
        })

        // console.log("option:",option);

    }catch(err){
        if(err.response.status === 400)
            toast.error(err.response.data.message);
        console.log("Payment error:",err.message);
        toast.error("Could not make payment",);
    }finally{
        toast.dismiss(toastId);
    }
}

// Verify the Payment
async function verifyPayment(bodyData, token, navigate, dispatch) {
  const toastId = toast.loading("Verifying Payment...")
  dispatch(setPaymentLoading(true))
  try {
    const response = await apiConnector("POST", COURSE_VERIFY_API, bodyData, {
      Authorization: `Bearer ${token}`,
    })

    console.log("VERIFY PAYMENT RESPONSE FROM BACKEND............", response)

    if (!response.data.success) {
      throw new Error(response.data.message)
    }

    toast.success("Payment Successful. You are Added to the course ")
    navigate("/dashboard/enrolled-courses")
    dispatch(resetCart())
  } catch (error) {
    console.log("PAYMENT VERIFY ERROR............", error)
    toast.error("Could Not Verify Payment.")
  }
  toast.dismiss(toastId)
  dispatch(setPaymentLoading(false))
}

// Send the Payment Success Email
async function sendPaymentSuccessEmail(response, amount, token) {
  try {
    await apiConnector(
      "POST",
      SEND_PAYMENT_SUCCESS_EMAIL_API,
      {
        orderId: response.razorpay_order_id,
        paymentId: response.razorpay_payment_id,
        amount,
      },
      {
        Authorization: `Bearer ${token}`,
      }
    )
  } catch (error) {
    console.log("PAYMENT SUCCESS EMAIL ERROR............", error)
  }
}