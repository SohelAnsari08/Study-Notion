
import Logo from "../../assets/Logo/Logo-Full-Light.png";
import FooterSubHeading from "../core/Footer/footerSubHeading";
import FooterTag from "../core/Footer/footerTag";
import { FaFacebook, FaGoogle, FaTwitter, FaYoutube } from "react-icons/fa";
import { FooterLink2 } from "../../data/footer-links";

const BottomFooter = ["Privacy Policy", "Cookie Policy", "Terms"];
const Company = ["About","Careers", "Affliates"]
const Resources = [
  "Articles",
  "Blog",
  "Chart Sheet",
  "Code challenges",
  "Docs",
  "Projects",
  "Videos",
  "Workspaces",
];
const Plans = ["Paid memberships", "For students", "Business solutions"];
const Community = ["Forums", "Chapters", "Events"];


const Footer = () => {

    function fgh(){
        Company.map( (element) => {
            console.log(element);
        })
    }

    return(
        // Footer Section
        <div className="bg-richblack-800">

            <div className="w-11/12 mx-auto pb-4 mb-7  p-[56px] flex flex-row gap-5 border-b border-richblack-600">
                {/* Left Part */}
                <div className="flex justify-between pr-[5rem]  w-[50%] border-r border-richblack-600">

                    {/* Column 1 */}
                    <div className="flex w-[30%] flex-col gap-3">
                        <img src={Logo} alt="logo" className="object-contain w-[205px]"/>

                        <FooterSubHeading>Company</FooterSubHeading>

                        <div className="flex flex-col gap-2"> 
                            {
                                Company.map( (element,index) => {
                                    return(
                                        <FooterTag key={index} tagDetails={element} toLink={`/${element.toLowerCase()}`}/>
 
                                    )
                                })
                            }
                        </div>

                        <div className="flex gap-3 text-richblack-400 text-lg">
                            <FaFacebook/>
                            <FaGoogle/>
                            <FaTwitter/>
                            <FaYoutube/>
                        </div>

                    </div>
                    
                    {/* Column 1 */}
                    <div className="flex flex-col gap-3">
                        <FooterSubHeading>Resources</FooterSubHeading>

                        <div className="flex flex-col gap-2"> 
                            {
                                Resources.map( (element,index) => {
                                    return(
                                        <FooterTag key={index} tagDetails={element} toLink={`/${element.toLowerCase()}`}/>
 
                                    )
                                })
                            }
                        </div>

                        <div className="flex flex-col gap-3 mt-[20px]">
                            <FooterSubHeading>Support</FooterSubHeading>
                            <div>
                                <FooterTag tagDetails={"Help Center"} toLink={"/help-center"}/>
                            </div>
                        </div>
                    </div>
                    
                    {/* Column 3 */}
                    <div className="flex flex-col gap-8">
                            <div className="flex flex-col gap-3">
                                <FooterSubHeading>Plans</FooterSubHeading>

                                <div className="flex flex-col gap-2">
                                    {
                                        Plans.map( (element,index) => {
                                            return(
                                                <FooterTag key={index} tagDetails={element} toLink={`/${element.toLowerCase()}`}/>
                                            )
                                        })
                                    }
                                </div>

                            </div>

                            <div className="flex flex-col gap-3">
                                <FooterSubHeading>Community</FooterSubHeading>

                                <div className="flex flex-col gap-2">
                                    {
                                        Community.map( (element,index) => {
                                            return(
                                                <FooterTag key={index} tagDetails={element} toLink={`/${element.toLowerCase()}`}/>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                    </div>
                </div>

                {/* Right Part */}
                <div className="flex justify-between pr-[3rem] pl-3  w-[50%]">

                    {/* column 1 */}
                    <div className="flex flex-col gap-3">
                        <FooterSubHeading>{FooterLink2[0].title}</FooterSubHeading>

                        <div className="flex flex-col gap-2"> 
                            {
                                FooterLink2[0].links.map( (element,index) => {
                                    return(
                                        <FooterTag key={index} tagDetails={element.title} toLink={element.link}/>
 
                                    )
                                })
                            }
                        </div>
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col gap-3">
                        <FooterSubHeading>{FooterLink2[1].title}</FooterSubHeading>

                        <div className="flex flex-col gap-2"> 
                            {
                                FooterLink2[1].links.map( (element,index) => {
                                    return(
                                        <FooterTag key={index} tagDetails={element.title} toLink={element.link}/>
 
                                    )
                                })
                            }
                        </div>
                    </div>

                    {/* Column 3 */}
                    <div className="flex flex-col gap-3">
                        <FooterSubHeading>{FooterLink2[2].title}</FooterSubHeading>

                        <div className="flex flex-col gap-2"> 
                            {
                                FooterLink2[2].links.map( (element,index) => {
                                    return(
                                        <FooterTag key={index} tagDetails={element.title} toLink={element.link}/>
 
                                    )
                                })
                            }
                        </div>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default Footer;