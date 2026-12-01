const {instance} = require("../config/razorpay");
const Course = require("../models/Course");
const User = require("../models/User");
const mailSender = require("../utils/mailSender");
const {courseEnrollmentEmail} = require("../mail/template/courseEnrollmentEmail");
const mongoose = require("mongoose");
const crypto = require("crypto");

// capture the payment and initiate the Razorpay order
exports.capturePayment = async(req, res) => {
    // get courseId and userID
    const {courseId} = req.body;
    const userId = req.user.id;
    // validation
    // valid courseID
    if(!courseId){
        return res.status(400).json({
            success: false,
            message:"Please provide valid courseId"
        })
    }
    // valid courseDetail\
    let course;
    try{
        course = await Course.findById(courseId);
        if(!course){
            return res.status(404).json({
                success: false,
                message: "Please provide valid course Id"
            })
        }

        // user already buyed the course
        const uid = new mongoose.Types.ObjectId(userId);
        if(course.studentEnrolled.includes(uid)){
            return res.json({
                success: false,
                message:"Student already buyed the course"
            });
        }

    }catch(error){
        console.log("Error in capturePayment:",error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
    // order create
    const amount = course.price;
    const currency = "INR";

    const options ={
        amount: amount*100,
        currency,
        reciept: Math.random(Date.now()).toString(),
        notes:{
            courseId: courseId,
            userId: userId,
        }

    }

    try{
        // initiate the payment using razorpay
        const paymentResponse = await instance.orders.create(options);
        console.log(paymentResponse);

        // return response
        return res.status(200).json({
            success: true,
            courseName : course.courseName,
            courseDescription: course.courseDescription,
            thumnail: course.thumnail,
            orderId: paymentResponse.id,
            currency: paymentResponse.currency,
            amount: paymentResponse.amount 
        });


    }catch(error){
        console.log(error);
        res.json({
            success: false,
            message: "Could not initiate Order"
        });
    }
    
}

// verify signature of Razorpay and server
exports.verifySignature = async(req, res) => {
    const webhookSecret =  "12345678";

    const signature = req.headers("x-razorpay-signature");

    const shasum =  crypto.createHmac("sha256", webhookSecret);
    shasum.update(JSON.stringify(req.body));
    const digest = shasum.digest("hex");

    if(signature == digest){
        console.log("Payment is authorized");

        const {courseId, userId} = req.body.payload.payment.entity.notes;

        try{
            // enrolled student in course 
            // 1. add userId in course studentEnrolled
            const enrolledCourse = await Course.findByIdAndUpdate(
                courseId,
                {
                    $push:{
                        studentEnrolled: userId
                    }
                },
                {new:true},
            )

            if(!enrolledCourse){
                return res.status(500).json({
                    success: false,
                    message: "Course not found"
                })
            }

            // 2. add courseId in user course
            const enrolledStudent = await User.findByIdAndUpdate(
                userId,
                {
                    $push:{
                        courses: courseId
                    }
                },
                {new:true}
            );

            // send confirmation mail
            const mailResponse = await mailSender(
                enrolledStudent.email,
                "Congratulation from StudyNotion",
                "Successfully buyed the courses"
            );

            // send response 
            return res.status(200).json({
                success: true,
                message:"Signature verified and course Enrolled"
            })

        }catch(error){
            console.log(error);
            return res.status(500).json({
                success: false,
                message:error.message 
            })
        }
    }
    else{
        return res.status(400).json({
            success: false,
            message: "Invalid request"
        })
    }

}