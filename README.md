## 👥 Authors

- **SVETLANA CARASENI** – ID: 20223547  
- **ABDULMUHSEN ALZOUBA** – ID: 20215679  


# OCP SB – Online Course Platform

OCP SB is a web-based online course enrollment platform that allows users to register, log in, browse courses, enroll with installment payments, and manage their purchased courses through a personal dashboard.

The project demonstrates real database usage, authentication, and user-specific data handling using a modern Backend-as-a-Service solution. 

---

## 🚀 Features

- User registration and login
- Course catalog (3x3 grid layout)
- Course details page
- Enrollment with installment payment (demo)
- Personal dashboard with enrolled courses
- User-specific data (each user sees only their own courses)
- Unified design across all pages

---

## 🛠 Technologies Used

- HTML 
- CSS  
- JavaScript 
- Supabase (PostgreSQL, Auth, Row Level Security)

---

## 🗄 Database

This project uses **Supabase PostgreSQL** as the database.

### Tables:
- `courses`
- `user_courses`

Each enrolled course is linked to the authenticated user.

Row Level Security (RLS) ensures that users can access **only their own data**.

---

## 🔐 Authentication

Authentication is implemented using **Supabase Auth**.

Only authenticated users can:
- Enroll in courses
- Access the dashboard
- View their enrolled courses

---

## 💳 Payment

Payment is a **demo simulation only**:
- No real payment gateway
- No real card data
- Used to demonstrate installment logic and database interaction

---

## ⚠️ Important Notes

- **ASP / IIS is NOT used**
- The project is fully client-side
- Backend functionality is provided by Supabase

---

## 📁 Project Structure

OCP-SB/
├── css/  
├── js/  
├── images/  
├── pages/  
│   ├── login.html  
│   ├── register.html  
│   ├── courses.html  
│   ├── course_details.html  
│   ├── payment.html  
│   └── dashboard.html  
├── index.html  
└── README.md  

---

## ✅ Conclusion

OCP SB is a modern online course platform that demonstrates secure authentication, real database usage, and user-specific data handling without using ASP.
