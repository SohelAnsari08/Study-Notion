import { Link } from "react-router-dom"


const FooterTag = ({tagDetails, toLink}) => {
    return(
        <Link to={toLink}>
            <div className="text-[14px] text-richblack-400 cursor-pointer hover:text-richblack-50 transition-all duration-200">
                {tagDetails}
            </div>
        </Link>
    )
}

export default FooterTag;