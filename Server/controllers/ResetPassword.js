
const User = require("../models/User");
const bcrypt = require("bcrypt");
const mailSender = require("../utils/mailSender");

// reset passwordToken
exports.resetPasswordToken = async (req, res) => {
    try{
        // get email from the req body
        const {email} = req.body;

        //check user for this email, validate email
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                success: true,
                message: "User does not exist"
            });
        }

        // generate token
        const token = crypto.randomUUID();

        //update user by adding token and expires
        const updatedUser = await User.findOneAndUpdate(
            {email:email}, 
            {token:token, resetPasswordExpires: Date.now() + 5*60*1000},
            {new: true}
        )

        // create URL
        const url = `http://localhost:3000/update-password/${token}`;

        // send mail
        try{
            await mailSender(email,
                "Reset Password",
                `Password reset link: ${url}`
            )
        } catch(err){
            console.log("Error while sending mail for reset password:", err);
        }

        // send res
        return res.status(200).json({
            success: true,
            message:"Password reset link send Successfully"
        })


    }catch(error){
        console.log("Errorn while generating reser Pswd token:",error);
        return res.status(500).json({
            success: false,
            message:"Something went wrong"
        });
    }
}


// reset passsword
exports.resetPassword = async (req, res) => {
    try{
        // data fetch
        const {password, confirmPassword, token} = req.body;
        // console.log("Start")
        // validate data
        if(!password || !confirmPassword || !token){
            return res.status(403).json({
                success: true,
                message: "All fields requires"
            });
        }

        if(password !== confirmPassword){
            return res.json({
                success: false,
                message: "Password not matching"
            })
        }

        // find user detail using token
        const user = await User.findOne({token});
        // console.log("user not found");
        if(!user){
            return res.status(400).json({
                success: false,
                message:"Token invalid"
            })
        }

        // token time check
        if(user.reserPasswordExpires < Date.now()){
            return res.json({
                success: false,
                message:"Token expires, please try again"
            })
        }

        // hash password
        let hashPassword;
        try{
            hashPassword = await bcrypt.hash(password, 10);
        }catch(err){
            return res.json({
                success: false,
                message:"Error while hashing password"
            })
        }
        // console.log('Password hashed');
        // update the password
        const updateUser = await User.findOneAndUpdate(
            {token:token},
            {password:hashPassword},
            {new: true}
        );
        // console.log("Password updated");
        // send response
        return res.status(200).json({
            success: true,
            message:"Password reset successfully"
        })

    }catch(error){
        console.log("Error while reseting the password:",error);
        return res.status(500).json({
            success: false,
            message:"Error During reseting the password"
        })
    }
}



