
const jwt = require("jsonwebtoken");
require("dotenv").config();

// auth
exports.auth = async(req, res, next) => {
    try{
        // Extract JWT
        const token = req.cookies?.token || 
              req.body?.token || 
              req.header("Authorization")?.replace("Bearer ", "");

        // validation
        if(!token){
            console.log("Token missing");
            return res.status(401).json({
                success: false,
                message: "Token Missing"
            })
        }

        // verify token
        try{
            const payLoad = jwt.verify(token, process.env.JWT_SECRET);
            // console.log("Token Verified");
            req.user = payLoad;
        } catch(error){
            console.log("Error in verifying Token:", error);
            return res.status(401).json({
                success: false,
                message:"Token Invalid"
            });
        }

        next();

    } catch(error){
        console.log("Error in token verifying auth.js", error);
        return res.status(500).json({
            success: false,
            message: "Error while verifying Token"
        })
    }
}

// isStudent 
exports.isStudent = async(req, res, next) => {
    try{
        if(req.user.accountType !== "Student"){
            return res.status(401).json({
                success:false,
                message:"This is protected route for student"
            });
        }

        next();
    }catch(error){
        return res.status(500).json({
            success: false,
            message:"User role is not Matching"
        });
    }

}

// isInstructor
exports.isInstructor = async(req, res, next) => {
    try{
        if(req.user.accountType !== "Instructor"){
            return res.status(401).json({
                success:false,
                message:"This is protected route for Instructor"
            });
        }

        next()
    }catch(error){
        return res.status(500).json({
            success: false,
            message:"User role is not Matching"
        });
    }
}

//isAdmin
exports.isAdmin = async(req, res, next) => {
    try{
        if(req.user.accountType !== "Admin"){
            return res.status(401).json({
                success:false,
                message:"This is protected route for Admin"
            });
        }
        next();
    }catch(error){
        return res.status(500).json({
            success: false,
            message:"User role is not Matching"
        });
    }
}



