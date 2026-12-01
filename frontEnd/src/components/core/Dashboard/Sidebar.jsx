
import { useDispatch, useSelector } from "react-redux";
import { sidebarLinks } from "../../../data/dashboard-links";
import { logout } from "../../../services/operations/authApi";
import { VscSignOut } from "react-icons/vsc"
import SidebarLinks from "./SidebarLinks";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ConfirmationModal from "../../common/ConfirmationModal";

const Sidebar = () => {

    const {user, loading: profileLoading} = useSelector( (state) => state.profile);
    const {loading: authLoading} = useSelector( (state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // to keep track of confirmation modal
    const [confirmationModal, setConfirmationModal] = useState(null);

    if(authLoading || profileLoading){
        return(
            <div className="mt-2">
                Loading...
            </div>
        )
    }


    return(
        <div className="min-w-[222px] flex flex-col border-r-[1px] border-r-richblack-700
        h-[calc(100vh-3.5rem)] bg-richblack-800 py-10">

            <div className="flex flex-col">
                {
                    sidebarLinks.map( (link) => {
                        if(link.type && user?.accountType !== link.type) return null
                        return(
                            <SidebarLinks key={link.id} link={link} />
                        )
                    })
                }
            </div>

            <div className="mx-auto mt-6 mb-6 h-[1px] w-10/12 bg-richblack-600 "></div>

            <div className="flex flex-col">

                <SidebarLinks 
                    link={{name:"Settings", 
                    path:"dashboard/setting", 
                    icon:"VscSettingsGear"}} 
                />

                <button
                    onClick={ () => setConfirmationModal({
                        text1: "Are You Sure?",
                        text2: "You Will be logged out of your Account",
                        btn1Text: "Logout",
                        btn2Text: "Cancle",
                        btn1Handler: () => dispatch(logout(navigate)),
                        btn2Handler: () => setConfirmationModal(null),
                        
                    })}
                    className="px-8 py-2 text-sm font-medium text-richblack-300"
                >

                    <div className="flex items-center gap-x-2">
                        <VscSignOut className="text-lg" />
                        <span>Logout</span>
                    </div>

                </button>

            </div>

            {confirmationModal && <ConfirmationModal modalData={confirmationModal} />}

        </div>
    )
}

export default Sidebar;

