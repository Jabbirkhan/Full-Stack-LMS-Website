# Learning Management System (LMS)

A modern, full-stack **Learning Management System (LMS)** built using the **MERN Stack** (**MongoDB, Express.js, React.js, and Node.js**).
The platform provides a complete online learning experience with dedicated portals for **Students** and **Admin/Educators**.
Students can browse courses, preview lectures, enroll through Stripe payments, track course progress, complete lectures, and submit ratings. Administrators and educators can manage courses, chapters, lectures, enrollments, and educational content through a powerful management dashboard.

---

# 🚀 Features
## 👨🎓 Student Features
- ✅ User Registration & Login
- ✅ Email Verification with OTP
- ✅ Forgot Password & Password Reset
- ✅ Google OAuth Authentication
- ✅ GitHub OAuth Authentication
- ✅ Browse Available Courses
- ✅ Search Courses
- ✅ Filter Courses by:
  - Category
  - Level
  - Language
- ✅ Sort Courses by Relevance
- ✅ Preview Selected Lectures
- ✅ Stripe Course Enrollment
- ✅ Access Purchased Courses
- ✅ Track Lecture Completion
- ✅ Submit Course Ratings
- ✅ View Course Ratings
- ✅ Delete Ratings
- ✅ Profile Management
- ✅ Upload Profile Image
- ✅ Delete Account
- ✅ Contact Form
- ✅ Responsive Design
---
## 👨🏫 Admin / Educator Features
- ✅ Single Admin/Educator Account Restriction
- ✅ Email & Password Authentication
- ✅ Course Management
- ✅ Chapter Management
- ✅ Lecture Management
- ✅ Enrollment Analytics
- ✅ Student Enrollment Tracking
- ✅ Course Updates & Maintenance
- ✅ Lecture Preview Controls
- ✅ Profile Management
- ✅ OTP-Based Password Recovery
- ✅ Secure Logout
---
# 🛠️ Technology Stack
## 🎨 Frontend
| Technology | Purpose |
|------------|----------|
| React.js | User Interface |
| Tailwind CSS | Styling |
| React Router DOM | Client-Side Routing |
| Context API | State Management |
| Axios | HTTP Requests |
---
## ⚡ Backend
| Technology | Purpose |
|------------|----------|
| Node.js | JavaScript Runtime |
| Express.js | Backend Framework |
| REST APIs | API Architecture |
---
## ☁️ Database
| Technology | Purpose |
|------------|----------|
| MongoDB Atlas | Database Management |
---
## 🔐 Authentication & Security
| Technology | Purpose |
|------------|----------|
| JWT | Authentication |
| bcrypt | Password Hashing |
| Cookie-Based Authentication | Session Management |
| Google OAuth | OAuth Login |
| GitHub OAuth | OAuth Login |
---
## 📂 Media Storage
| Technology | Purpose |
|------------|----------|
| Cloudinary | Media Storage |
| Multer | File Upload Handling |
---
## 📧 Email Services
| Technology | Purpose |
|------------|----------|
| Nodemailer | Email Delivery |
| SMTP | Email Transport |
---
## 💳 Payment Processing
| Technology | Purpose |
|------------|----------|
| Stripe | Course Enrollment Payments |
---
## 🚦 Security & Performance
| Technology | Purpose |
|------------|----------|
| Upstash Redis | API Rate Limiting |
---
## 🚀 Deployment
| Component | Platform |
|------------|----------|
| Student Frontend | Vercel |
| Admin Dashboard | Vercel |
| Backend API | Render |
| Database | MongoDB Atlas |
---
# 📂 Project Structure
```text
LMS-Website/
│
├── frontend/        # Student Application
├── admin/           # Admin / Educator Dashboard
├── backend/         # Express API & Business Logic
└── README.md
```
---
# 👥 User Roles
The LMS supports two main user roles.
---
## 👨🎓 Student
Students can:
- Register & Login
- Browse Courses
- Preview Lectures
- Purchase Courses
- Access Learning Content
- Track Learning Progress
- Submit Ratings
- Manage Profiles
---
## 👨🏫 Admin / Educator
Educators can:
- Create Courses
- Manage Chapters
- Manage Lectures
- Monitor Enrollments
- Update Course Information
- Control Lecture Previews
- Manage Educational Content
> **Note:** The application documentation refers to this role as both **Admin** and **Educator**. Use whichever title matches your implementation.
---
# 📚 Course Management
## Create Courses
Educators can create courses with:
- Course Thumbnail
- Course Title
- Description
- Category
- Level
- Language
- Price
- Discount Percentage
---
## 📖 Chapter Management
Each course can contain multiple chapters.
Educators can:
- Add Chapters
- Update Chapters
- Delete Chapters
---
## 🎥 Lecture Management
Lecture features include:
- Video Uploads
- Lecture Titles
- Duration Tracking
- Preview Availability
### Lecture Capabilities
- Preview-Enabled Lectures
- Locked Premium Content
- Completion Tracking
### Educator Actions
- Add Lectures
- Update Lectures
- Delete Lectures
---
# 🔍 Course Discovery
Students can discover educational content through:
- Browse Courses
- Search by Course Title
- Filter by Category
- Filter by Level
- Filter by Language
- Sort by Relevance
---
## 📑 Course Detail Page
Each course displays:
- Thumbnail
- Title
- Description
- Category
- Instructor Information
- Student Enrollment Count
- Review Count
- Curriculum Structure
- Pricing Information
- Preview Lectures
---
## 👨🏫 Instructor Information
Each course contains:
- Instructor Name
- Professional Title
- Profile Image
- Skills
- Biography
---
# 🎓 Learning Experience
## Enrollment Workflow
1. Register or Login
2. Browse Available Courses
3. View Course Details
4. Preview Lectures
5. Complete Stripe Payment
6. Access Enrolled Course
7. Watch Lectures
8. Mark Lectures as Completed
9. Submit Course Rating
---
## 📈 Progress Tracking
Students can:
- View Enrolled Courses
- Open Lectures
- Track Learning Progress
- Mark Lectures as Completed
---
## ⭐ Course Ratings
Students can:
- View Ratings
- Submit Ratings
- Delete Ratings
Ratings help improve course quality and provide valuable feedback for educators.
---
# 💳 Payment Integration
The LMS integrates with **Stripe** for secure online course enrollment.
---
## Enrollment Process
1. Select a Course
2. Proceed to Stripe Checkout
3. Verify Payment
4. Generate Enrollment
5. Unlock Course Content
---
# 👤 User Profile Management
Students can update:
- Name
- Phone Number
- Profile Image
---
## Additional Account Actions
- Delete Account
- Logout
- Manage Profile Information
---
# 📬 Contact & Information Pages
## ℹ️ About Page
Displays information about:
- Institution
- Educator
- Teaching Organization
- Company Information
---
## 📞 Contact Page
Students can:
- Send Questions
- Submit Feedback
- Request Assistance
Messages are delivered through configured SMTP email services.
---
## 🔒 Privacy Policy
Provides information regarding:
- Data Usage
- Privacy Practices
- User Rights
---
# 📱 Pages & Screens
## 👨🎓 Student Frontend
| Page |
|--------|
| Register |
| Login |
| Home |
| Courses |
| Course Detail |
| My Enrollments |
| Profile |
| About |
| Contact |
| Privacy Policy |
| Forgot Password |
| Verify Email |
---
## 👨🏫 Admin / Educator Dashboard
| Page |
|--------|
| Register |
| Login |
| Add Course |
| Add Chapter |
| Add Lecture |
| All Courses |
| Enrollments |
| Profile |
| Forgot Password |
---
# 🌐 API Architecture
The backend uses separate route groups for Students and Educators.
## Base Routes
```js
app.use('/api/v1/student', studentRouter);
app.use('/api/v1/educator', educatorRouter);
```
---
# 👨🎓 Student APIs
### Base URL
```text
/ api/v1/student
```
| Method | Endpoint | Description |
|----------|------------|-------------|
| POST | /register | Register Student |
| POST | /login | Login Student |
| GET | /verify | Verify Student |
| POST | /logout | Logout Student |
| GET | /profile | Get Profile |
| PATCH | /update-profile | Update Profile |
| DELETE | /delete-account | Delete Account |
| GET | /send-verify-email-otp | Send Verification OTP |
| POST | /verify-email-otp | Verify OTP |
| POST | /send-reset-password-otp | Send Reset OTP |
| POST | /verify-reset-password-otp | Verify OTP |
| POST | /reset-password | Reset Password |
| GET | /courses | Get Courses |
| GET | /course-all-chapters/:id | Get Chapters |
| GET | /chapter-all-lectures/:id | Get Lectures |
| GET | /fetch-lecture-video | Fetch Video |
| GET | /course-total-enrollments/:id | Enrollment Count |
| POST | /lecture-completed/:courseId/:lectureId | Mark Lecture Completed |
| GET | /course-rating/:id | Get Ratings |
| POST | /student-rating-on-course/:courseId | Student Rating |
| POST | /add-rating/:courseId | Add Rating |
| POST | /delete-rating/:ratingId | Delete Rating |
| POST | /create-enrollment/:id | Create Enrollment |
| POST | /verify-stripe-payment | Verify Payment |
| GET | /all-enrollments | Student Enrollments |
| POST | /send-contact-message | Contact Support |
---
# 👨🏫 Educator APIs
### Base URL
```text
/api/v1/educator
```
| Method | Endpoint | Description |
|----------|------------|-------------|
| POST | /register | Register Educator |
| POST | /login | Login Educator |
| GET | /verify | Verify Educator |
| POST | /logout | Logout |
| GET | /profile | Profile Details |
| PATCH | /update-profile | Update Profile |
| DELETE | /delete-account | Delete Account |
| GET | /send-verify-email-otp | Send Verification OTP |
| POST | /verify-email-otp | Verify OTP |
| POST | /send-reset-password-otp | Send Reset OTP |
| POST | /verify-reset-password-otp | Verify OTP |
| POST | /reset-password | Reset Password |
| POST | /add-course | Create Course |
| GET | /educator-all-courses | All Courses |
| PATCH | /update-course/:id | Update Course |
| DELETE | /delete-course/:id | Delete Course |
| GET | /course-rating/:id | Course Ratings |
| GET | /course-total-enrollments/:id | Enrollment Details |
| GET | /all-enrollments | All Enrollments |
| POST | /add-chapter/:id | Create Chapter |
| GET | /course-all-chapters/:id | Get Chapters |
| PATCH | /update-chapter/:id | Update Chapter |
| DELETE | /delete-chapter/:id | Delete Chapter |
| POST | /add-lecture/:id | Create Lecture |
| GET | /chapter-all-lectures/:id | Get Lectures |
| PATCH | /update-lecture/:id | Update Lecture |
| DELETE | /delete-lecture/:id | Delete Lecture |
---
# ☁️ Database & Media Storage
## MongoDB Atlas
Stores:
- Students
- Educators
- Courses
- Chapters
- Lectures
- Ratings
- Enrollments
- Profile Data
- Media URLs
---
## Cloudinary
Used for storing:
- Course Thumbnails
- Profile Images
- PDF Files
- Media Assets
---
## Multer
Handles:
- Course Image Uploads
- Profile Image Uploads
- Lecture Video Uploads
---
# 📧 Email Services
The application uses **Nodemailer** and **SMTP** for:
- Email Verification OTPs
- Password Reset OTPs
- Contact Form Messages
- Account Notifications
---
# ⚙️ Environment Variables
## Backend (`backend/.env`)
```env
PORT=
ADMIN_EMAIL=
MONGODB_URI=
DB_NAME=
JWT_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_CALLBACK_URL=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
GITHUB_CALLBACK_URL=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
SENDER_EMAIL=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_WEBHOOK_ENDPOINT=
```
---
## Frontend (`frontend/.env`)
```env
VITE_BACKEND_URL=http://localhost:8012
```
---
## Admin Dashboard (`admin/.env`)
```env
VITE_BACKEND_URL=http://localhost:8012
```
> ⚠️ Replace it with your backend URL.
---
# 🚀 Installation & Setup
## 1️⃣ Clone Repository
```bash
git clone https://github.com/Jabbirkhan/Full-Stack-LMS-Website.git
```
---
## 2️⃣ Install Dependencies
### Backend
```bash
cd backend
npm install
npm run server
```
### Frontend
```bash
cd frontend
npm install
npm run dev
```
### Admin Dashboard
```bash
cd admin
npm install
npm run dev
```
---
## 3️⃣ Configure Environment Variables
Create:
```text
backend/.env
frontend/.env
admin/.env
```
Configure:
- MongoDB Atlas
- Cloudinary
- Stripe
- SMTP
- Google OAuth
- GitHub OAuth
- Upstash Redis
---
# 🔒 Security Features
- bcrypt Password Hashing
- JWT Cookie Authentication
- Protected Routes
- Email Verification
- OTP-Based Password Recovery
- OAuth Authentication
- Input Validation
- Secure File Uploads
- API Rate Limiting with Upstash Redis
- Centralized Error Handling
---
# 📱 Responsive Design
Optimized for:
- 💻 Desktop
- 📱 Mobile Devices
- 📟 Tablets
---
# ☁️ Deployment Architecture
| Component | Platform |
|------------|------------|
| Student Frontend | Vercel |
| Admin Dashboard | Vercel |
| Backend API | Render |
| Database | MongoDB Atlas |
| Storage | Cloudinary |
---
# ✅ Testing Checklist
## Authentication
- [ ] Registration
- [ ] Login
- [ ] Logout
- [ ] Email Verification
- [ ] OTP Password Reset
- [ ] Google OAuth
- [ ] GitHub OAuth
## Course Management
- [ ] Create Course
- [ ] Update Course
- [ ] Delete Course
- [ ] Chapter Management
- [ ] Lecture Management
- [ ] Video Uploads
## Learning Features
- [ ] Enrollment Flow
- [ ] Stripe Payments
- [ ] Course Access
- [ ] Lecture Completion
- [ ] Course Ratings
## General
- [ ] Contact Form Delivery
- [ ] Responsive UI
- [ ] Environment Configuration
---
# 📄 License
This project is licensed under the **MIT License**.
---
# 👨💻 Author
Developed using:
- React.js
- Node.js
- Express.js
- MongoDB Atlas
- Cloudinary
- Stripe Integration
- JWT Authentication
- Google & GitHub OAuth
- Tailwind CSS
---
