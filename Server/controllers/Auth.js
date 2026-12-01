const User = require("../models/User");
const OTP = require("../models/OTP");
const otpGenerator = require("otp-generator");
const bcrypt = require("bcrypt");
const Profile = require("../models/Profile");
const jwt = require("jsonwebtoken");
const mailSender = require("../utils/mailSender");
require("dotenv").config();

// otp sender
exports.sendOTP = async(req,res) => {
    try{

        // fetch email from req body
        const {email} = req.body;

        // check user already exist 
        const checkUserPresent = await User.findOne({email});

        // is user already exist return a response
        if(checkUserPresent){
            res.status(401).json({
                success: false,
                message: "User already exist"
            })
        }

        // OTP generator
        var otp = otpGenerator.generate(6, {
            upperCaseAlphabets : false,
            lowerCaseAlphabets: false,
            specialChars: false
        });
        console.log("OTP generated:",otp);

        // check unique otp or not
        let result = await OTP.findOne({otp:otp});

        // if not generated unique otp generate till unique otp
        while(result){
            otp = otpGenerator.generate(6, {
                upperCaseAlphabets : false,
                lowerCaseAlphabets: false,
                spcialChars: false
            });

            result = await OTP.findOne({otp:otp});
        }

        // create an entry in db
        const otpBody = await OTP.create({
            email, otp:otp
        });
        console.log(otpBody);

        // send an response
        res.status(200).json({
            success: true,
            message: "OTP generated successfully",
            otp
        })

    } catch(error){
        console.log(error);
        res.status(500).json({
            sucess:true,
            message: error.message
        })
    }
}

//sign up
exports.signUp = async (req, res) => {
    try{
        //fetch data from request body

        const {
            firstName, 
            lastName, 
            email, 
            password, 
            confirmPassword,
            accountType,
            otp
        } = req.body;
        
        // validate data
        if(!firstName || !lastName || !email || !password || !confirmPassword || !otp || !accountType){
            return res.status(403).json({
                success: false,
                message: "All fields are required"
            })
        }

        // console.log("All fields Came");

        // password match karlo
        if(password!==confirmPassword){
            return res.status(403).json({
                success: false,
                message: "Match the passwords"
            });
        }

        // check user already exist
        const checkUser = await User.findOne({email});

        if(checkUser){
            return res.status(409).json({
                success: false,
                message: "User already Exist"
            });
        }

        //find most recent OTP stored for the User
        const recentOTP = await OTP.findOne({ email }).sort({ createdAt: -1 });
        console.log("RecentOTP:",recentOTP);

        // validate OTP
        if(!recentOTP){
            //OTP not found
            return res.status(400).json({
                success: false,
                message: "OTP NOT FOUND, Plese try again",
            });
        } else if(otp !== recentOTP.otp){
            console.log("RecentOtp:",recentOTP.otp);
            console.log("Req:",otp);
            // Invalid OTP
            return res.status(400).json({
                success: false,
                message: "Invalid OTP",
            });
        }
        
        // console.log("OTP matched");
        // hash password
        let hashPassword;
        try{
            hashPassword = await bcrypt.hash(password,10);
        }catch(error){
            return res.status(500).json({
                success: false,
                message: "Error in hashing Password"
            })
        }

        // create entry in DB

        const profileDetails = await Profile.create({
            gender:null,
            dateOfBirth:null,
            about:null,
            contactNumber: null,
        });

        const user = await User.create({
            firstName,
            lastName,
            email,
            password: hashPassword,
            accountType,
            additionalDetails: profileDetails._id,
            image:`https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`,
        });

        // return res
        res.status(200).json({
            success: true,
            data: user,
            message: "User Sign Up Successfully",
        });

    
    }catch(error){
        console.log("Error in Sign Up:", error);
        return res.status(500).json({
            success: false,
            message: "User Sign Up failed, Please try again",
        })
    }
}

// login
exports.login = async (req, res) => {
    try{

        // fetch Data
        const {email, password} = req.body;

        // validate data
        if(!email || !password){
            return res.status(403).json({
                success: false,
                message: "All fields are required"
            })
        }

        // user exist 
        const user = await User.findOne({email});
        // if not exist
        if(!user){
            return res.status(401).json({
                success: false,
                message: "User Not Sign Up, Please Sign Up first"
            })
        }

        // password check and generate JWT token
        const payLoad = {
            email: user.email,
            id: user._id,
            accountType: user.accountType,
        }

        if(await bcrypt.compare(password,user.password)){
            // password match
            let token = jwt.sign(payLoad, process.env.JWT_SECRET, {
                expiresIn: "2h"
            });

            user.token = token;
            user.password = undefined;

            // create cookei and send response
            const options = {
                expires: new Date(Date.now() + 3*24*60*60*1000),
                httpOnly:true
            }

            return res.cookie("token", token, options).json({
                success: true,
                token,
                user,
                message:"Loged in successfully"
            })

        } else{
            return res.status(401).json({
                success: false,
                message: "Password is Incorrect",
            })
        }

    } catch(error){
        console.log("Error in Login:", error);
        return res.status(500).json({
            success: false,
            message: "Login Failed"
        });

    }
}

// change password
exports.changePassword = async (req, res) => {
    try{
        // fetch data
        const {email,oldPassword, newPassword, confirmNewPassword} = req.body;
        
        // validate data
        if(!email || !oldPassword || !newPassword || !confirmNewPassword){
            return res.status(403).json({
                success: true,
                message: "All fields requires"
            });
        }
        // match the password
        if(newPassword !== confirmNewPassword){
            return res.status(400).json({
                success: false,
                message: "New Password Not matching, please match"
            })
        }

        // find the user
        const user = await User.findOne({email});

        // match password and update the password
        if(await bcrypt.compare(oldPassword, user.password)){

            // hash new password 
            let hashNewPassword;
            try{
                hashNewPassword = await bcrypt.hash(newPassword, 10);
            } catch(error){
                return res.status(400).json({
                    success: false,
                    message: "Error in hashing New Password"
                })
            }
            
            // update the user
            const updateUser = await User.findOneAndUpdate(
                {email:email} , {password: hashNewPassword}, {new:true}
            );

            //send mail
            try{
                await mailSender(email,"Password Change","Your password change successfully")
            }catch(err){
                return res.json({
                    success: false,
                    message:"Error while sending mail"
                })
            }


            return res.status(200).json({
                success: true,
                message: "Password change successfully",
                updateUser
            })

        } else{
            return res.status(400).json({
                success: false,
                message: "Old password is incorrect"
            })
        }

        
    } catch(error){
        console.log("Error in changing Password:", error);
        return res.status(500).json({
                success: false,
                message: "Error in changing Password"
            });
    }
}



