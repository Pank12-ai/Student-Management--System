# 🎓 AI-Powered Student Management System

A full-stack web application built using the MERN stack to manage student records, handle authentication, and provide AI-powered career guidance based on students' skills and career goals.

## 🚀 About the Project

The **AI-Powered Student Management System** is designed to simplify student data management through role-based dashboards and secure authentication.

Administrators can manage student records, while students can access and update their profiles and explore AI-powered career recommendations based on their skills and future goals.

## ✨ Key Features

- 🔐 **Secure Authentication** – User registration and login with JWT-based authentication.
- 👥 **Role-Based Authorization** – Separate access and dashboards for Admin and Student roles.
- 📊 **Admin Dashboard** – Manage, view, add, edit, and delete student records.
- 👤 **Student Dashboard** – View and update personal and academic information.
- 🔑 **Password Recovery** – Forgot password and reset password functionality.
- 🤖 **AI Career Guidance** – Get career analysis and recommendations based on skills and career goals.
- 🔍 **Student Management** – Search, filter, and manage student information.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT |
| AI Integration | Google Gemini API |
| API Communication | Axios |
| Development Tools | VS Code, Git, GitHub |

## 📸 Screenshots

### Register Page
![Registration Page](Register_Page.png)
### Login Page
![Login Page](Login_Page.png)

### Admin Dashboard
![Admin Dashboard](Admin_dashboard.png)

### Student Dashboard
![Student Dashboard](User_dashboard.png)

### AI Career Analysis
![AI Career Analysis](Career_Analysis.png)

## 📁 Project Structure

```text
Student-Management-System/
│
├── Backend/
│   └── Expressdir/
│       ├── Controllers/
│       ├── Middleware/
│       ├── Models/
│       ├── Routes/
│       ├── Services/
│       ├── index.js
│       └── package.json
│
├── Frontend/
│   └── frontend/
│       ├── src/
│       │   ├── components/
│       │   ├── Pages/
│       │   ├── services/
│       │   └── App.jsx
│       └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Pank12-ai/Student-Management--System.git
```

```bash
cd Student-Management--System
```

### 2. Setup Backend

```bash
cd Backend/Expressdir
npm install
```

Create a `.env` file inside `Backend/Expressdir` and configure the required environment variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add other required API and email credentials according to your backend configuration.

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd Frontend/frontend
npm install
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

The backend will run on:

```text
http://localhost:3000
```

## 🔒 Security

- Environment variables are stored in `.env`.
- Sensitive credentials should never be committed to GitHub.
- JWT authentication is used to protect authorized routes.
- Role-based middleware restricts access to protected resources.

## 🎯 Project Objective

This project demonstrates practical implementation of full-stack web development concepts, including REST APIs, database integration, authentication, authorization, CRUD operations, and AI integration.

## 👨‍💻 Author

**Pankaj Kumar**

- GitHub: [Pank12-ai](https://github.com/Pank12-ai)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/pankaj-kumar-40073a215/)
- ---

## 🚀 Live Demo

- **Frontend:** [Click Here](https://student-management-frontend-dusky-eta.vercel.app/)
- **Backend:** [API Server](https://student-management-backend-fuyl.onrender.com)

---

⭐ If you find this project interesting, feel free to explore the repository!
