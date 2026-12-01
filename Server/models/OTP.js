const mongoose = require("mongoose");
const mailSender = require("../utils/mailSender");
const emailTemplate = require("../mail/template/emailVerificationTemplate");

const OTPSchema = new mongoose.Schema({
    email:{
        type: String,
        required: true,
        trim:true
    },
    otp:{
        type: String,
        required: true,
        trim:true
    },
    de:{
        type:Date,
        default: Date.now(),
        expires: 5*60,
    }
});

// a function to send emails
async function sendVerificationEmail(email, otp){
    try{
        const mailResponse = await mailSender(email, "Verification Email", emailTemplate(otp));
        console.log("Email send successfully:", mailResponse);
    }
    catch(error){
        console.log("Error occured while sending mails:", error);
        throw error;
    }
}

OTPSchema.pre("save", async function(){
    try{
        await sendVerificationEmail(this.email, this.otp);
    }catch(error){
        console.log("Error occurred while sending mail: ", error);
        throw error;
    }
})


module.exports = mongoose.model("OTP", OTPSchema);