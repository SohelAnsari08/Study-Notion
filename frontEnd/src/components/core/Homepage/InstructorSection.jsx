import HighlightText from "./HighlightText";
import CTAButton from "./button";
import { FaArrowRight } from "react-icons/fa";
import Instructor from "../../../assets/Images/Instructor.png"


const InstructorSection = () => {
    return(
        <div className="mx-auto">
            <div className="flex gap-16 mt-16">

                <div className="w-[45%]">
                    <img src={Instructor} alt="" className="shadow-[-20px_-20px_0px_0px_rgba(255,255,255,1)]" />
                </div>

                <div className="flex flex-col gap-10 justify-center w-[45%]">

                    <div className="font-semibold text-4xl">
                        Become an <br/>
                        <HighlightText text={"instructor"}/>
                    </div>

                    <p className="font-medium text-[16px] w-[90%] text-richblack-300"> 
                        Instructors from around the world teach millions of students on StudyNotion. We provide the tools and skills to teach what you love.
                    </p>

                    <div className="w-fit">
                        <CTAButton active={true} linkto={"/signup"}>
                            <div className="flex flex-row items-center gap-2">
                                Start Teaching Today
                                <FaArrowRight/>
                            </div>
                        </CTAButton>
                    </div>
                    
                    
                </div>

            </div>
        </div>
    )
}

export default InstructorSection;
