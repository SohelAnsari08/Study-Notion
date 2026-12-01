import HighlightText from "./HighlightText";
import know_your_progress from "../../../assets/Images/Know_your_progress.png";
import compare_with_others from "../../../assets/Images/Compare_with_others.png";
import plan_your_lesson  from "../../../assets/Images/Plan_your_lessons.png"
import CTAButton from "../Homepage/button";

const LearningLanquageSection = () => {
    return(
        <div className="mt-[130px]">
            <div className="flex flex-col gap-3 items-center">
                <div className="text-4xl text-richblack-900 font-semibold">
                    Your swiss knife for <HighlightText text={"learning any language"}/> 
                </div>
                <p className=" text-lg w-[75%] text-center text-richblack-600">
                    Using spin making learning multiple languages easy. with 20+ languages realistic voice-over, progress tracking, custom schedule and more.
                </p>

                <div className="flex items-center justify-center -mb-2">
                    <img 
                        src={know_your_progress}
                        alt="knowYourProgress"
                        className="object-contain -mr-32"
                    />
                    <img 
                        src={compare_with_others}
                        alt="comparewithothers"
                        className="object-contain -mr-32"
                    />
                    <img 
                        src={plan_your_lesson}
                        alt="planyourlesson"
                    />
                </div>

                <CTAButton active={true} linkto={"signup"}>Learn More</CTAButton>

            </div>
        </div>
    )
}

export default LearningLanquageSection;