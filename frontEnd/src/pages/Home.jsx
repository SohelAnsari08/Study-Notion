import { Link } from "react-router-dom"
import { FaArrowRight } from "react-icons/fa";
import CTAButton from "../components/core/Homepage/button"
import Banner from "../assets/Images/banner.mp4"
import HighlightText from "../components/core/Homepage/HighlightText";
import CodeBlocks from "../components/core/Homepage/CodeBlocsk";
import TimelineSection from "../components/core/Homepage/TimelineSection";
import LearningLanquageSection from "../components/core/Homepage/LearningLanguageSection";
import InstructorSection from "../components/core/Homepage/InstructorSection";
import ExploreMore from "../components/core/Homepage/ExploreMore";
import Footer from "../components/common/footer";
import ReviewSlider from "../components/common/ReviewSlider";

const Home = () => {
    return(
        <div>
            {/* Section 1 */}
           
             <div className="relative mx-auto w-11/12 flex flex-col gap-8 items-center text-white justify-between">

                
                <Link to={"/signup"}>
                    <div className="mt-16 p-1 group bg-richblack-800 text-richblack-100 mx-auto border-b-[0.5px] rounded-full transition-all duration-300 hover:scale-95 
                     w-fit hover:border-none">
                        <div className="font-medium flex items-center gap-2 rounded-full px-10 py-[5px] transition-all duration-300 group-hover:bg-richblack-900 ">
                            <p>Become an Instructor</p>
                            <FaArrowRight />
                        </div>
                    </div>
                </Link>

                <div>
                    <p className="text-center text-4xl font-semibold text-white">Empower Your Future with 
                        <HighlightText text={" Coding Skills"} />
                    </p>
                </div>

                <div className="-mt-3 w-[90%] text-center text-lg font-bold text-richblack-300">
                    With our online coding courses, you can learn at your own pace, from anywhere in the world, and get access to a wealth of resources, including hands-on projects, quizzes, and personalized feedback from instructors.
                </div>

                <div className="mt-8 flex flex-row gap-7">
                    <CTAButton active={true} linkto={"/signup"}>Learn More</CTAButton>
                    <CTAButton active={false} linkto={"/login"}>Book Demo</CTAButton>
                </div>

                {/* Hero section video */}
                <div className="w-[90%] my-12 shadow-[-10px_-5px_50px_0px_rgba(255,255,255,1)] shadow-blue-500">
                    <video
                    className="shadow-[20px_20px_0px_0px_rgba(255,255,255,1)]"
                    muted
                    loop
                    autoPlay>
                        <source src={Banner}/>
                    </video>
                </div>


                <div className="mx-auto w-[90%]">
                    <CodeBlocks
                        position={"lg:flex-row"}
                        heading={
                            <div>
                                Unlock your  
                                <HighlightText text={" Coding potential "}/>
                                with our online courses.
                            </div>
                        } 
                        subHeading={"Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."}
                        ctabtn1={
                            {
                                linkTo: '/signup',
                                active: true,
                                text: "Try it Yourself"
                            }
                        }
                        ctabtn2={
                            {
                                linkTo: '/login',
                                active: false,
                                text: "Learn More"
                            }
                        }
                        codeBlock={
                            `<!DOCTYPE html>
                            <html lang="en">
                            <head>
                            <title>This is myPage</title>
                            </head>
                            <body>
                            <h1><a href="/">Header</a></h1>
                            <nav> <a href="/one">One</a><a href="/two">Two</a> <a href="/three">Three</a>
                            </nav>
                            </body>`
                        }

                        codeColor={"text-yellow-25"}
                   />
                </div>

                <div className="mx-auto w-[90%]">
                    <CodeBlocks
                        position={"lg:flex-row-reverse"}
                        heading={
                            <div>
                                Start 
                                <HighlightText text={` Coding`}/><br/>
                                <HighlightText text={`in Seconds`}/>
                            </div>
                        } 
                        subHeading={"Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."}
                        ctabtn1={
                            {
                                linkTo: '/signup',
                                active: true,
                                text: "Continue Lesson"
                            }
                        }
                        ctabtn2={
                            {
                                linkTo: '/login',
                                active: false,
                                text: "Learn More"
                            }
                        }
                        codeBlock={
                            `import React from "react";
                            import CTAButton from "./Button";
                            import TypeAnimation from "react-type";
                            import { FaArrowRight } from "react-icons/fa";

                            const Home = () => {
                            return (
                            <div>Home</div>
                            )
                            }
                            export default Home;`
                        }

                        codeColor={"text-white"}
                   />
                </div>
                
                <div>
                    <ExploreMore/>
                </div>
                


            </div>


            {/* Section 2 */}
            <div className="bg-pure-greys-5 text-richblack-700 pb-10">

                <div className="homepage_bg h-[333px] mt-6">

                            <div className="w-11/12 max-w-maxContent flex items-center gap-5 mx-auto">
                                
                                <div className="flex items-center mx-auto mt-[220px] gap-2">
                                    <CTAButton active={true} linkto={"/signup"}>
                                        <div className="flex items-center gap-2">
                                            Explore Full Catalog 
                                            <FaArrowRight/>
                                        </div>
                                    </CTAButton>
                                    <CTAButton active={false} linkto={"/login"}>Learn More</CTAButton>
                                </div>

                            </div>
                </div>
                
                <div className="w-11/12 mx-auto mt-[85px] pb-8 max-w-maxContent items-center justify-between gap-7">
                        <div className="flex flex-row justify-between ">
                                <div className="w-[45%] text-4xl font-bold text-richblack-800">
                                    Get the skills you need for a <HighlightText text={"job that is in demand."}/>
                                </div>

                                <div className=" w-[40%] flex flex-col gap-10">
                                    <p className="text-[16px]">The modern StudyNotion is the dictates its own terms. Today, to be a competitive specialist requires more than professional skills.</p>
                                    <div className="w-[30%]">
                                        <CTAButton active={true} linkto={"/signup"}>Learn More</CTAButton>
                                    </div>
                                </div>
                        </div>


                        <TimelineSection/>

                        <LearningLanquageSection/>
                </div>

                        
            </div>

            {/* Section 3 */}
            <div className="w-11/12  max-w-maxContent mx-auto flex flex-col items-center gap-8 bg-richblack-900 text-white">

                <InstructorSection/>

                <h1 className="text-center text-4xl font-semibold mt-10">Review from other Learners</h1> 

                <ReviewSlider/> 
                
            </div>


            {/* Section 4 */}
            <Footer/>
        </div>
    )
} 

export default Home;