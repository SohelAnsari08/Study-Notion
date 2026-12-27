import { Link, matchPath } from "react-router-dom";
import Logo from "../../assets/Logo/Logo-Full-Light.png";
import {NavbarLinks} from "../../data/navbar-links";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineShoppingCart } from "react-icons/ai";
import ProfileDropDown from "../core/Auth/ProfileDropDown";
import { useEffect, useState } from "react";
import { apiConnector } from "../../services/apiConnector";
import { categories } from "../../services/apis";
import { IoIosArrowDown } from "react-icons/io";




const Navbar = () => {
    const {token} = useSelector( (state) => state.auth);
    const {user} = useSelector( (state) => state.profile);
    const {totalItems} = useSelector( (state) => state.cart);
    const location = useLocation();

    const [subLinks, setSubLinks] = useState([]);

    const fetchSubLinks = async() => {
            try{
                // console.log("API: ",categories.CATEGORIES_API);
                const result =await apiConnector("GET", categories.CATEGORIES_API);
                // console.log("result come");
                // console.log(result.data.getAllCategory);
                setSubLinks(result.data.getAllCategory);
            }catch(error){
                console.log("Could not fetch the category list")
            }
    }

    useEffect(() => {
        fetchSubLinks();
    }, [])

    const matchRoute = (route) => {
        return matchPath({path:route}, location.pathname);
    }

    return(
        <div className="h-14 flex justify-between items-center border-b-[1px] border-b-richblack-700">
            <div className="w-11/12 mx-auto max-w-maxContent flex flex-row items-center justify-between">

                {/* Image */}
                <Link to={"/"}>
                    <img src={Logo} />
                </Link>

                {/* Nav Links */}
                <nav>
                    <ul className="flex gap-6 text-richblack-25">
                        {
                            NavbarLinks.map( (link, index) => {
                                return(
                                    <li key={index}>
                                        {
                                            link.title === "Catalog" ? 
                                            (
                                                <div className=" relative flex items-center gap-2 group ">
                                                    <p>{link.title}</p>
                                                    <IoIosArrowDown/>

                                                    <div className="invisible absolute left-[50%]  translate-x-[-50%] translate-y-[56%]
                                                    flex  flex-col gap-5 bg-richblack-5 rounded-md p-4 text-richblack-900
                                                     opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100
                                                     lg:w-[300px] z-10">

                                                        <div className="fixed left-[53%] -z-10 -top-2 h-10 w-10 rotate-45 bg-richblack-5"></div>
                                                        {
                                                           subLinks.length ? 
                                                           (subLinks.map( (element, index) => (
                                                                <Link to={`catalog/${element.name}`} key={index}>
                                                                    <div  className="text-[18px] py-3 px-3 rounded-md hover:bg-richblack-100 ">
                                                                        {element.name}
                                                                    </div>
                                                                </Link>
            
                                                            )) )
                                                            : 
                                                            (<div>Loading....</div>)
                                                        }
                                                    </div>

                                                </div>
                                            ) : 
                                            (
                                                <Link to={link?.path}>
                                                    <p className={`${ matchRoute(link?.path) ? "text-yellow-25": " text-richblack-25"}`}>
                                                        {link.title}
                                                    </p>
                                                </Link>
                                            )
                                        }
                                    </li>
                                )
                            })
                        }
                    </ul>
                </nav>


                {/* login/signup/Dashboard */}
                <div className=" flex gap-x-4 items-center">
                     
                    {
                        user && user?.accountType !== "Instructor" &&
                        <Link to={"/dashboard/cart"} className="relative">
                            <AiOutlineShoppingCart/>
                            {
                                totalItems > 0 && (
                                    <span>
                                        {totalItems}
                                    </span>
                                )
                            }
                        </Link>

                    }
                    {
                        token === null && (
                            <Link to={"/login"}>
                               <button className="border border-richblack-700 bg-richblack-800 text-richblack-100 px-[12px] py-[8px] rounded-md">
                                    Log in
                               </button> 
                            </Link>
                        )
                    }
                    {
                        token === null && (
                            <Link to={"/signup"}>
                               <button className="border border-richblack-700 bg-richblack-800 text-richblack-100 px-[12px] py-[8px] rounded-md">
                                    Signup
                               </button> 
                            </Link>
                        )
                    }
                    {
                        token!== null && <ProfileDropDown/>
                    }

                </div>

            </div>
        </div>
    )
}

export default Navbar;
