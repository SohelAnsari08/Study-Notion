# 🎓 StudyNotion – Online Learning Platform

**StudyNotion** is a full-stack EdTech platform built using the MERN stack, where instructors can create and manage courses, and students can explore, purchase, and enroll in courses.

The platform provides a seamless learning experience with secure authentication, course management, cloud-based media uploads, and online payment integration.

## 🚀 Live Demo

- **Frontend:** [StudyNotion – Live Website](https://study-notion-frontend-lemon.vercel.app/)


## ✨ Features

### 👤 Authentication & Authorization
- User registration and login.
- Secure authentication using JWT.
- Cookie-based session management.
- Role-based authorization for students and instructors.
- Profile management and profile picture updates.

### 📚 Course Management
- Instructors can create, edit, and delete courses.
- Upload course thumbnails and learning materials.
- Organize courses into categories and sections.
- Add lectures and video content.
- Publish and manage courses.

### 🎓 Student Features
- Browse and explore available courses.
- View detailed course information.
- Purchase and enroll in courses.
- Access enrolled courses and learning content.
- Track learning progress.

### 💳 Payment Integration
- Integrated Razorpay payment gateway.
- Secure course purchasing workflow.
- Payment verification and enrollment management.
- Payment success notifications.

### ☁️ Media Management
- Cloudinary integration for image and video uploads.
- Manage course thumbnails and profile pictures.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Redux Toolkit
- Tailwind CSS
- JavaScript
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

**Tools & Services**
- Cloudinary
- Razorpay
- Git & GitHub
- Vercel (Frontend Deployment)
- Render (Backend Deployment)

## 📂 Project Structure

```text
Study-Notion/
│
├── Server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── index.js
│
└── frontEnd/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── slices/
    │   └── App.js
    └── package.json
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/SohelAnsari08/Study-Notion.git
cd Study-Notion
```

### 2. Setup Backend

```bash
cd Server
npm install
```

Create a `.env` file in the Server directory:

```env
PORT=4000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUD_NAME=your_cloudinary_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
RAZORPAY_KEY=your_razorpay_key
RAZORPAY_SECRET=your_razorpay_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontEnd
npm install
```

Create a `.env` file and configure the required frontend environment variables:

```env
REACT_APP_BASE_URL=http://localhost:4000/api/v1
REACT_APP_RAZORPAY_KEY=your_razorpay_key
```

Start the frontend:

```bash
npm start
```

## 🔐 Environment Variables

Make sure to configure your own MongoDB, Cloudinary, JWT, and Razorpay credentials.

**Never commit your `.env` files or expose secret keys on GitHub.**

## 📸 Project Screenshots

### 🏠 Homepage
![StudyNotion Homepage](./screenshots/homepage.png)

### 📚 Course Catalog
![Course Catalog](./screenshots/courseCatalog.png)

### 🎓 Course Details
![Course Details](./screenshots/courseDetails.png)

### 📊 Instructor Dashboard
![Instructor Dashboard](./screenshots/instructorDashboard.png)

### 📊 Student Dashboard
![Student Dashboard](./screenshots/studentDashboard.png)


## 🎯 What I Learned

- Building and deploying a complete MERN stack application.
- Implementing JWT-based authentication and role-based authorization.
- Managing application state using Redux Toolkit.
- Designing RESTful APIs using Express.js.
- Working with MongoDB relationships and Mongoose population.
- Integrating Cloudinary for media uploads.
- Implementing Razorpay payment integration.
- Deploying frontend and backend separately using Vercel and Render.
- Handling production environment variables and CORS configuration.

## 👨‍💻 Author

**Sohel Ansari**

- GitHub: [Your GitHub Profile](https://github.com/SohelAnsari08)

---

⭐ If you find this project interesting, consider giving it a star!