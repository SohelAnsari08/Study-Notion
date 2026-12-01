import { Link } from "react-router-dom"

const Button = ({children,active,linkto}) => {
    return(
        <Link to={linkto}>
            <p className={`text-center font-bold text-[13px] sm:text-[16px] px-6 py-3 rounded-md hover:scale-95 transition-all duration-200
                ${active? "bg-yellow-50 text-black shadow-[2px_2px_0px_0px_rgba(255,255,255,0.18)]" : "bg-richblack-800 text-white  border-b-[0.5px] border-r-[0.5px]"}`}>
                {children}
            </p>
        </Link>
    )
}

export default Button;