import { useState } from "react";
import {HomePageExplore} from "../../../data/homepage-explore"
import HighlightText from "./HighlightText";
import CourseCard from "./CourseCard";

const tabsName = [
    "Free",
    "New to coding",
    "Most popular",
    "Skills paths",
    "Career paths"
]

const ExploreMore = () => {

    const [currentTab, setCurrentTab] = useState(tabsName[0]);
    const [courseDetails, setCourseDetails] = useState(HomePageExplore[0].courses);
    const [currentCard, setCurrentCard] = useState(HomePageExplore[0].courses[0].heading);
    // console.log(courseDetails);
    
    function setMyCard(value){
        // console.log(value);
        setCurrentTab(value);
        const result = HomePageExplore.filter( (course) => course.tag === value);
        setCourseDetails(result[0].courses);
        setCurrentCard(result[0].courses[0].heading);
        // console.log("Result:",result);
        // console.log("Result:",currentCard);
        // console.log(`${currentTab}: ${courseDetails}`);
    
    }

    return(
        <div className="relative w-full">
            
            <h1 className="text-4xl font-semibold text-center">Unlock the <HighlightText text={"Power of Code"} /> </h1>
            <div className="text-center text-richblack-300 text-lg mt-1">Learn to Build Anything You Can Imagine</div>
            

        
            <div className="flex gap-4 bg-richblack-800 rounded-full p-2 px-3 mb-6 mt-6"> 
                {
                    tabsName.map( (element, index) => {
                        return(
                            <div key={index} onClick={() => setMyCard(element)}
                                className={`text-[16px] ${currentTab === element ? "bg-richblack-900 text-richblack-5 font-medium" : "text-richblack-200"}
                                rounded-full transition-all duration-200 cursor-pointer hover:bg-richblack-900 px-7 py-2`}
                            >
                                {element}
                            </div>
                        )
                    })
                }
            </div>


            <div className="lg:h-[150px]"></div>
            

            <div className="absolute w-full -bottom-[11rem] -left-[14rem] flex flex-row gap-20 items-center">
                {
                    courseDetails.map( (element, index) => {
                        return(
                            <CourseCard
                                key = {index}
                                card = {element}
                                currentCard = {currentCard}
                                setCurrentCard = {setCurrentCard}
                            />
                        )
                    })
                }
            </div>


        </div>
    )
}

export default ExploreMore;