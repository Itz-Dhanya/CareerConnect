# CareerConnect – Online Job and Internship Portal

## 1. Project Overview

CareerConnect is a Java Full Stack web application designed to help students and job seekers explore job and internship opportunities, apply for suitable positions, and track their application status.

The platform also provides an administrator dashboard through which administrators can manage opportunities and monitor student applications.

The main aim of this project is to simplify the job and internship application process by providing a centralized online platform.

## 2. Project Objectives

- Provide a centralized platform for job and internship opportunities.
- Help students discover suitable career opportunities.
- Allow students to apply for jobs and internships online.
- Enable students to track their application status.
- Allow administrators to manage opportunities and applications.
- Automatically close opportunities after their application deadline.

## 3. Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Maven

### Database
- MySQL
- MySQL Workbench

### Development Tools
- Visual Studio Code
- Git
- Postman (for API testing)

## 4. Main Features

### Student Module

- Student registration.
- Secure login and authentication.
- Browse available job and internship opportunities.
- View complete opportunity details.
- Apply for opportunities.
- View submitted applications.
- Track application status.
- Logout functionality.

### Administrator Module

- Secure administrator login.
- Admin dashboard.
- View total opportunities.
- View total applications.
- View pending applications.
- Add new opportunities.
- Edit existing opportunities.
- Delete opportunities.
- View student applications.
- Update application statuses.

### Automatic Deadline Management

- Each opportunity has an application deadline.
- Opportunities are automatically marked as closed after the deadline.
- Students cannot apply for expired opportunities.
- Closed opportunities remain visible with their status.

## 5. Project Structure

```text
careerconnect/
│
├── src/
│   └── main/
│       ├── java/com/careerconnect/
│       │   ├── config/
│       │   ├── controller/
│       │   ├── dto/
│       │   ├── entity/
│       │   ├── repository/
│       │   └── service/
│       │
│       └── resources/
│           └── application.properties
│
├── frontend/
│   ├── index.html
│   ├── register.html
│   ├── login.html
│   ├── opportunities.html
│   ├── opportunities-details.html
│   ├── dashboard.html
│   ├── admin-dashboard.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── api.js
│       ├── register.js
│       ├── login.js
│       ├── opportunities.js
│       ├── opportunity-details.js
│       ├── dashboard.js
│       └── admin-dashboard.js
│
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md
```

## 6. Database Configuration

Database Name: `careerconnect`

Main database tables:

1. `users` – Stores student and administrator account information.
2. `opportunities` – Stores job and internship details.
3. `applications` – Stores student applications and their statuses.

### Database Setup

1. Install and open MySQL Server.
2. Open MySQL Workbench.
3. Create the database:

```sql
CREATE DATABASE careerconnect;
```

4. Configure the database connection in `application.properties`.
5. Run the Spring Boot application to initialize the database tables if JPA schema generation is configured.

Do not publish database passwords or other private credentials.

## 7. Prerequisites

Install the following software before running the project:

- Java JDK
- Visual Studio Code
- MySQL Server
- MySQL Workbench
- Git
- Maven (or use the included Maven Wrapper)
- Live Server extension in VS Code

## 8. How to Run the Project

### Step 1: Open the Backend

Open the CareerConnect project folder in VS Code.

### Step 2: Configure MySQL

Update the database connection details in:

`src/main/resources/application.properties`

Use your own local MySQL credentials. Do not commit passwords to GitHub.

### Step 3: Start the Backend

Open the VS Code terminal in the folder containing `pom.xml`.

Run:

```bash
.\mvnw.cmd spring-boot:run
```

The Spring Boot backend runs at:

`http://127.0.0.1:8080`

### Step 4: Start the Frontend

1. Open `frontend/index.html`.
2. Right-click the file.
3. Select Open with Live Server.

The frontend will run at an address similar to:

`http://127.0.0.1:5500`

## 9. Important API Endpoints

### Authentication

- `POST /api/users/register` – Register a student.
- `POST /api/auth/login` – Login.
- `GET /api/auth/me` – Get authenticated user details.
- `POST /api/auth/logout` – Logout.

### Opportunities

- `GET /api/opportunities` – View opportunities.
- `GET /api/opportunities/{id}` – View opportunity details.

### Applications

- `POST /api/applications` – Submit an application.
- `GET /api/applications/my` – View student applications.
- `GET /api/applications/{id}` – View application details.

### Administrator

- `GET /api/admin/opportunities` – View all opportunities.
- `POST /api/admin/opportunities` – Add an opportunity.
- `PUT /api/admin/opportunities/{id}` – Update an opportunity.
- `DELETE /api/admin/opportunities/{id}` – Delete an opportunity.
- `GET /api/admin/applications` – View applications.
- `PUT /api/admin/applications/{id}/status` – Update application status.

## 10. Application Status

Applications can have the following statuses:

- PENDING
- REVIEWED
- ACCEPTED
- REJECTED

## 11. Security

- Passwords are stored using BCrypt password hashing.
- Spring Security handles authentication and authorization.
- Student and administrator access are separated using roles.
- Session-based authentication is used.
- Administrator endpoints are protected against unauthorized access.

## 12. Future Enhancements

- Email notifications for application status updates.
- Resume upload functionality.
- Advanced opportunity search and filtering.
- Personalized job recommendations.
- Interview scheduling.
- Analytics and reporting for administrators.

## 13. Conclusion

CareerConnect provides a convenient platform for students to discover job and internship opportunities and manage their applications.

The project demonstrates the practical implementation of Java full-stack development using Spring Boot, Spring Security, MySQL, HTML, CSS, and JavaScript.

It also provides experience in REST API development, database integration, authentication, authorization, and responsive web application development.

---

**Project Name:** CareerConnect  
**Project Type:** Java Full Stack Web Application  
**Database:** MySQL  
**Backend:** Java Spring Boot  
**Frontend:** HTML, CSS, JavaScript