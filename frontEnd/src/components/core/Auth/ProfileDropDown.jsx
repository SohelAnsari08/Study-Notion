import { useDispatch, useSelector } from "react-redux";
import { AiOutlineCaretDown } from "react-icons/ai";
import { useEffect, useState } from "react";
import { VscDashboard } from "react-icons/vsc";
import { VscSignOut } from "react-icons/vsc";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../../services/operations/authApi";

const ProfileDropDown = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {user} = useSelector( (state) => state.profile);
    const [dropDown, setDropDown] = useState(false);

    

    useEffect( () => {
        if(!user){
            console.log("Problem in Profile Dropdown")
            return null;
        }
    }, [user])
    

    const logOutClickHandeler = () => {
        setDropDown(false);
        dispatch(logout(navigate));
    }

    return(
        <div className="text-richblack-50 relative">
            
            {/* to close dropdown whenever click anywhere in the body */}
            {dropDown && (
                <div 
                    onClick={() => setDropDown(false)} 
                    className="fixed inset-0 z-40"
                />
            )}
            
            <div className="flex items-center gap-2" onClick={ () => setDropDown( (prev) => !prev )}>
                <img 
                    src={user?.image}
                    alt={user?.firstName}
                    className="aspect-square w-[30px] rounded-full object-cover"
                />
                <AiOutlineCaretDown className="text-sm text-richblack-100" />
            </div>

            {
                dropDown &&

                <div 
                className={` absolute mt-2 z-50 flex flex-col gap-2 bg-richblack-800  rounded-md border border-richblack-700`}>
                    <Link to={"/dashboard/my-profile"}>
                        <div className="flex items-center gap-2 px-2 py-2  hover:bg-richblack-600">
                            <VscDashboard className="text-lg" />
                            <p>Dashboard</p>
                        </div>
                        <div className="w-full bg-richblack-700 h-[1px]"></div>
                    </Link>
                    
                    <div 
                    onClick={logOutClickHandeler}
                    className="flex items-center cursor-pointer mt-[-8px] gap-2 px-2 py-2  hover:bg-richblack-600">
                        <VscSignOut className="text-lg" />
                        <p>Log out</p>
                    </div>
                </div>

            }
    

        </div>
    )
}

export default ProfileDropDown;
