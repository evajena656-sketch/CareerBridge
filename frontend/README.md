CareerBridge – Internship and Job Application Portal

CareerBridge is a web-based platform designed to connect students with internship and job opportunities. It allows students to create accounts, explore opportunities, apply for positions, and track their application status. Administrators can manage opportunities and student applications.

Features

Student

- Student Registration and Login
- Secure Password Hashing
- View Student Dashboard
- Browse Internship and Job Opportunities
- Search and Filter Opportunities
- Apply for Opportunities
- Track Application Status
- View and Update Student Profile
- Logout and Session Management

Admin

- Admin Login
- Admin Dashboard
- Manage Internship and Job Opportunities
- View and Manage Student Applications
- Role-Based Access Control

Technology Stack

Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Vite

Backend

- Java
- Spring Boot
- REST APIs
- Session-Based Authentication

Database

- MySQL

Development Tools

- Visual Studio Code
- IntelliJ IDEA / Spring Boot tools
- Postman
- Git and GitHub

Project Structure

CareerBridge/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
│
└── backend/
    ├── src/
    └── pom.xml

Installation and Setup

Frontend Setup

1. Clone the repository.
2. Open the frontend folder.
3. Install dependencies:

npm install

4. Start the development server:

npm run dev

5. Open the local URL provided by Vite.

Backend Setup

1. Open the backend project in your Java IDE.
2. Configure MySQL database connection in "application.properties".
3. Make sure MySQL is running.
4. Run the Spring Boot application.

Backend runs on:

http://localhost:8080

Authentication and Security

- Passwords are stored using password hashing.
- Student and Admin roles have separate access permissions.
- Session-based authentication is implemented.
- Protected endpoints require a valid authenticated session.
- Logout invalidates the active session.
- Students can view and update their own profiles.

Week 4 Verification

The following authentication and profile-related checks were performed:

- Successful authentication using "/api/auth/me"
- Student and Admin role-based access verification
- Student profile ownership verification
- Frontend login and dashboard redirection
- Logout and protected dashboard access verification
- Logout session invalidation
- Expired session verification
- Missing-field registration validation

Future Enhancements

- Improved opportunity recommendations
- Enhanced application tracking
- Additional student profile features
- Improved user experience and accessibility

Author

CareerBridge – Academic Project

Repository

GitHub:
https://github.com/evajena656-sketch/CareerBridge.git