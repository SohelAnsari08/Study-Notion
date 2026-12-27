const express = require("express");
const app = express();

// imported all routes
const userRoutes = require("./routes/User");
const profileRoutes = require("./routes/Profile");
const paymentRoutes = require("./routes/Payment");
const courseRoutes = require("./routes/Course");
const contactRoutes = require("./routes/Contact");


const dbConnect = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const {cloudinaryConnect} = require("./config/cloudinary");
const fileUpload = require("express-fileupload");
require("dotenv").config();

// PORT NUMBER
const PORT = process.env.PORT || 4000

// database connect
dbConnect();
// connect to cloudinary
cloudinaryConnect();

// middleware
app.use(express.json());
app.use(cookieParser());

const allowedOrigins = [
    "http://localhost:3000",
    "https://study-notion-frontend-lemon.vercel.app",
];

app.use(
    cors({
        origin: function (origin, callback) {
            if (!origin || allowedOrigins.includes(origin)) {
                callback(null, true);
            } else {
                callback(new Error("Not allowed by CORS"));
            }
        },
        credentials: true,
    })
);

app.use(
    fileUpload({
        useTempFiles:true,
        tempFileDir: "tem/",
    })
)

// routes
app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1/payment", paymentRoutes);
app.use("/api/v1/reach",contactRoutes);
app.use("/api/v1/payment", paymentRoutes);


// def route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Your server up and running"
    })
});


// activate server
app.listen(PORT, () => {
    console.log("Server is runnng at PORT:", PORT);
});
