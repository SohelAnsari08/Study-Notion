// import Template from "../assets/Images/login.webp";
import loginImg from "../assets/Images/login.webp"
import Template from "../components/core/Auth/Template";

function Login(){
    return(
        <div>
            <Template 
                title="Welcome Back"
                desc1="Buil skills for today, tomorrow, amd beyond."
                desc2="Education to future-proof your career"
                image={loginImg}
                formtype="login"
            />
        </div>
        
    )
}

export default Login;