import { TypeAnimation } from "react-type-animation";
import CTAButton from "./button";
import { FaArrowRight } from "react-icons/fa";

const CodeBlocks = ({
    position, heading, subHeading, ctabtn1, ctabtn2, codeBlock, backgroudGradient,codeColor
}) => {
    // console.log(position);
    return(
        <div className={`flex ${position} my-20 justify-between gap-10`}>
            {/* Section 1 */}
            <div className="w-[50%] flex flex-col gap-8">

                <div className="text-left  text-4xl font-semibold text-white">{heading}</div>
                
                <div className="text-richblack-300 font bold">
                    {subHeading}
                </div>

                <div className="mt-8 flex flex-row gap-7">

                    <CTAButton className="flex items-center" active={ctabtn1.active} linkto={ctabtn1.linkTo}>
                        <div className="flex gap-2 items-center">
                            {ctabtn1.text}
                            <FaArrowRight/>
                        </div>
                    </CTAButton>

                    <CTAButton className="flex items-center" active={ctabtn2.active} linkto={ctabtn2.linkTo}>
                            {ctabtn2.text}
                    </CTAButton>
                </div>


            </div>

            {/* Section 2 */}
            <div className=" h-fit pl-3 flex flex-row  justify-between w-[100%] text-[15px] lg:w-[500px] shadow-[5px_5px_50px_0px_rgba(255,255,255,1)] shadow-blue-500">
                {/* HW -> BG-gradient */}

                <div className="text-left py-1 pt-2 font-bold font-inter w-[10%] flex flex-col text-richblack-400 ">
                    <p>1</p>
                    <p>2</p>
                    <p>3</p>
                    <p>4</p>
                    <p>5</p>
                    <p>6</p>
                    <p>7</p>
                    <p>8</p>
                    <p>9</p>
                    <p>10</p>
                    <p>11</p>
                    <p>12</p>
                </div>

                <div className={`w-[90%] py-1 pt-2  flex flex-col gap-2 font-bold font-mono ${codeColor} pr-2`}>
                    <TypeAnimation
                        sequence={[codeBlock, 1000, ""]}
                        repeat={Infinity}
                        cursor={true}
                        omitDeletionAnimation={true}
                        style={
                            {
                                whiteSpace:"pre-line",
                                display:"block"
                            }
                        }
                    />
                </div>

            </div>
        </div>
    );
}

export default CodeBlocks