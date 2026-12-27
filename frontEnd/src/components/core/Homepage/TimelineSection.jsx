import logo1 from "../../../assets/TimeLineLogo/Logo1.svg"
import logo2 from "../../../assets/TimeLineLogo/Logo2.svg"
import logo3 from "../../../assets/TimeLineLogo/Logo3.svg"
import logo4 from "../../../assets/TimeLineLogo/Logo4.svg"
import timelineImg from "../../../assets/Images/TimelineImage.png"
const timeline = [
    {
        logo: logo1,
        heading: "Leadership",
        description: "Fully committed to the success company",
        line: true
    },

    {
        logo: logo2,
        heading: "Responsibility",
        description: "Students will always be our top priority",
        line: true
    },
    {
        logo: logo3,
        heading: "Flexibility",
        description: "The ability to switch is an important skills",
        line: true
    },
    {
        logo: logo4,
        heading: "Solve the problem",
        description: "Code your way to a solution",
        line: false
    },
    
]



const TimelineSection = () => {
    return (
        <div className="w-[100%] mx-auto mt-10">

            <div className="flex flex-row gap-16 items-center">

                {/* Left Part */}
                <div className=" w-[45%] flex flex-col gap-5 pl-8">
                    {
                        timeline.map( (element, index) => {
                            return(
                                <div className="flex  gap-6" key={index}>
                                    <div className="flex flex-col gap-2 items-center ">
                                        <div className="bg-white flex shadow-md items-center justify-center rounded-full w-[50px] h-[50px] ">

                                            <img src={element.logo} alt=""/>
                                        </div>
                                        {   element.line &&
                                            <div className="w-[1px] h-[50px] border border-richblack-100 border-dotted "></div>
                                        }
                                        
                                    </div>
                                    
                                    <div className="flex flex-col ">
                                        <p className="text-[18px] font-bold text-richblack-800 ">{element.heading}</p>

                                        <p className="text-base ">{element.description}</p>
                                    </div>

                                </div>
                            )
                        })
                    }
                </div>

                {/* Right Part */}
                <div className="relative">
                    <div className="w-[90%] my-12 shadow-[-10px_-5px_50px_0px_rgba(255,255,255,1)] shadow-blue-500">
                        <img src={timelineImg} alt="" className="shadow-[20px_20px_0px_0px_rgba(255,255,255,1)]"/>
                    </div>

                    <div className="flex py-9 px-8  justify-between uppercase text-white absolute bg-caribbeangreen-700 bottom-[-15px] left-[4.5%]">

                        <div className="flex items-center gap-16 px-7 border-r  border-caribbeangreen-300 text-[20px]">
                            <p className="text-3xl font-bold">10</p>
                            <p className="text-caribbeangreen-300 text-sm">Years <br/> Experience</p>
                        </div>

                        <div className="flex items-center gap-16 px-7 text-[20px]">
                            <p className="text-3xl font-bold">250</p>
                            <p className="text-caribbeangreen-300 text-sm">types of <br/> courses</p>
                        </div>

                    </div>

                </div>

            </div>


        </div>
    )
}

export default TimelineSection;