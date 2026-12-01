
import { HiUsers } from "react-icons/hi";
import { ImTree } from "react-icons/im";


const CourseCard = ({card, currentCard, setCurrentCard}) => {


    return(
        <div onClick={() => setCurrentCard(card.heading)}>
            <div className={`pt-10 pb-6 w-[350px] cursor-pointer   ${currentCard=== card.heading ? "bg-white shadow-[20px_20px_0px_0px_rgba(255,255,255,1)] shadow-yellow-50" : "bg-richblack-800"}`}>
                <div className={`px-6 text-[20px] font-semibold ${currentCard=== card.heading  ? "text-richblack-900" : "text-white"}`}>{card.heading}</div>

                <div className={`mt-3 px-6  ${currentCard=== card.heading  ? "text-richblack-400" : "text-richblack-400"}`}>
                    {card.description}
                </div>

                <div className="w-full mt-[4.5rem] border border-richblack-300 border-dashed "></div>

                <div className="flex justify-between mt-3">

                    <div className={`px-6 ${currentCard=== card.heading ? "text-blue-400": "text-richblack-400"} flex items-center gap-2 font-semibold`}>
                        <HiUsers/>
                        <p>{card.level}</p>
                    </div>

                    <div className={`px-6 ${currentCard=== card.heading ? "text-blue-400": "text-richblack-400"} flex items-center gap-2 font-semibold`}>
                        <ImTree/>
                        <p>{card.lessionNumber} <span>Lession</span> </p>
                    </div>

                </div>

            </div>

            
        </div>
    )
}

export default CourseCard;