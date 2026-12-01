import React from "react";
import signupImg from "../assets/Images/signup.webp"
import Template from "../components/core/Auth/Template";

function Signup(){
    return(
        <div>
            <Template 
                title="Join the millions learning to code with StudyNotion for free"
                desc1="Buil skills for today, tomorrow, amd beyond."
                desc2="Education to future-proof your career"
                image={signupImg}
                formtype="signup"
            />
        </div>
    )
}

export default Signup;