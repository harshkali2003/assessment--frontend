# 📗 Frontend README.md

```md
# Frontend – Task Management UI

This is a minimal React frontend built to demonstrate and interact with the backend APIs.  
The UI focuses on functionality rather than design, as required by the assessment.

---

## 🚀 Features

- User registration
- User login with JWT authentication
- Protected dashboard
- Create, view, and update tasks
- Logout functionality
- Clean and simple UI using plain CSS

---

## 🛠 Tech Stack

- React.js
- Axios
- React Router DOM
- Plain CSS

---

## 📂 Project Structure

frontend/
├── src/
│ ├── pages/
│ │ ├── Register.jsx
│ │ ├── Login.jsx
│ │ ├── Dashboard.jsx
│ ├── services/
│ │ └── api.js
│ ├── App.jsx
│ ├── main.jsx
│ └── styles.css
└── README.md

yaml
Copy code

---

## ▶️ How to Run the Frontend

```bash
git clone <repository_url>
cd frontend
npm install
npm run dev
The app will run on:

arduino
Copy code
http://localhost:5173
🔗 Backend Integration
The frontend connects to the backend using Axios.

Base URL
js
Copy code
http://localhost:5000
JWT Handling
Token is stored in localStorage

Automatically attached to requests using Axios interceptors

📄 Pages
1️⃣ Register Page
Create a new user account

Calls backend /register API

2️⃣ Login Page
Authenticate user

Stores JWT token

Redirects to dashboard

3️⃣ Dashboard (Protected)
Accessible only with valid JWT

Create and view tasks

Update tasks

Logout option

🔐 Route Protection
If JWT token is missing, users are redirected to the login page.

