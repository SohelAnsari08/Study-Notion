import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom";
import { buyCourse } from "../services/operations/studentFeaturesAPI";

const CourseDetails = () => {

    const {user} = useSelector( (state) => state.profile);
    const {token} = useSelector( (state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const courseId = useParams();

    const handleBuyCourse = () => {
        console.log('CourseId:', courseId);
        if(token){
            buyCourse(token,[courseId.coursesid],user,navigate,dispatch);
            return;
        }
    }

    return(
        <div className="flex items-center">
            <button 
            className="bg-yellow-50 p-5 mt-20"
            onClick={() => handleBuyCourse()}
            >
                BUY NOW
            </button>
        </div>
    )
}

export default CourseDetails