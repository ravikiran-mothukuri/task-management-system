Register Page:
<img width="1375" height="748" alt="Screenshot 2025-12-02 at 8 27 52 PM" src="https://github.com/user-attachments/assets/9ea9e61f-e424-4582-aa20-4142078c8e31" />
---------------------
Login Page:
<img width="1367" height="701" alt="Screenshot 2025-12-02 at 8 27 42 PM" src="https://github.com/user-attachments/assets/263c6ed8-1d1e-4ff8-be4d-75e4b770f42f" />
---------------------
Normal User:

<img width="1290" height="732" alt="Screenshot 2025-12-02 at 8 28 41 PM" src="https://github.com/user-attachments/assets/4f5764c4-2bcb-46ff-9c08-23273b615592" />

Admin User:

<img width="1310" height="752" alt="Screenshot 2025-12-02 at 8 28 19 PM" src="https://github.com/user-attachments/assets/827b09f7-017d-4434-950b-892709130b22" />



# Task Management System  
Backend Developer Intern Assignment – Spring Boot + React + MySQL

A fully functional Task Management System implementing:

- User Registration & Login  
- JWT Authentication  
- Role-Based Access (USER / ADMIN)  
- Task Creation, Viewing, Updating, Deleting  
- Secure API Access using JWT  
- React Dashboard to interact with the API  
- Swagger API Documentation  
- Scalable backend architecture with clear layering  

This project contains both **Backend (Spring Boot)** and **Frontend (React + Vite)** inside a single repository.

---

## 🚀 Tech Stack

### **Backend**
- Java 17  
- Spring Boot 3  
- Spring Security (JWT Authentication)  
- Spring Data JPA  
- MySQL  
- Swagger (OpenAPI)  

### **Frontend**
- React.js (Vite)  
- Axios  
- LocalStorage for JWT  
- Modern clean UI  

---

## 📂 Project Structure

<img width="312" height="89" alt="image" src="https://github.com/user-attachments/assets/65ddef72-c688-4a4f-af24-3e331c46123f" />



---

## 🔐 Authentication Features

- Register new users  
- Login with email + password  
- Password hashing using BCrypt  
- JWT token generation and validation  
- Protected APIs using Spring Security  

### Role-Based Access
| Role | Permissions |
|------|-------------|
| USER | Can manage only their own tasks |
| ADMIN | Can view/manage **all tasks** |

---

## 📝 Task Features

- Create Task  
- View Tasks  
  - USER -> sees only own tasks  
  - ADMIN -> sees all tasks  
- Update Task (title / description / status)  
- Delete Task  
- Task ownership retained via user_id  

---

## 📦 Backend Setup

### 1️⃣ Move into backend folder
bash
cd backend

### 2️⃣ Configure database in application.properties

  spring.datasource.url=jdbc:mysql://localhost:3306/db_name
  spring.datasource.username=root
  spring.datasource.password=yourpassword
  spring.jpa.hibernate.ddl-auto=update

3️⃣ Run the Spring Boot backend

  mvn spring-boot:run

Backend runs at:

  http://localhost:8080

💻 Frontend Setup:

1️⃣ Move into frontend:
  cd frontend

2️⃣ Install dependencies
npm install

3️⃣ Start the app
npm run dev

React frontend runs at:

  http://localhost:5173


🔑 How Authentication Works:

  1.User logs in → backend returns JWT

  2.Frontend stores JWT in localStorage

  3.All protected requests include:

      Authorization: Bearer <token>


  4.Spring Security + JWT Filter validates the token

  5.Authorized user is loaded into SecurityContext

📘 API Documentation (Swagger):

  http://localhost:8080/swagger-ui.html

You can test:
  .Register
  .Login
  .Create Task
  .Get All Tasks
  .Update Task
  .Delete Task

Use the Authorize button and paste:
  Bearer <your_jwt_token>

📡 API Endpoints Overview
Authentication
  POST /auth/register
  POST /auth/login

Tasks
  GET    /api/v1/tasks
  POST   /api/v1/tasks
  PUT    /api/v1/tasks/{id}
  DELETE /api/v1/tasks/{id}

🧱 Scalability Notes

  1.To scale this project for production-level traffic:

  2.Split services into microservices (Auth Service, Task Service).

  3.Use Redis caching to reduce DB read load.

  4.Deploy multiple backend instances behind a Load Balancer (Nginx/AWS).

  5.Containerize using Docker and orchestrate with Kubernetes for auto-scaling.

  6.Optimize database using indexes on email and user_id.

  7.Serve frontend with a CDN for faster global load times.


👨‍💻 Author:

M. Ravi Kiran

Backend Developer | Java | Spring Boot | React
Email: ravikiranmothukuri699@gmail.com

GitHub: https://github.com/ravikiran-mothukuri/


⭐ Thank You!

Feel free to explore the backend APIs using Swagger
and use the React interface for creating and managing tasks.


---

