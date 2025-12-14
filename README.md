# 🎯 Full-Stack Task Manager

A secure, scalable, and modern **Task Management Application** designed to demonstrate strong full-stack development skills, clean architecture, and industry-standard security practices.

Authenticated users can manage personal tasks with complete **CRUD** (Create, Read, Update, Delete) functionality, backed by a robust API and a responsive frontend.

---

## ✨ Project Overview

**Purpose**
To build a real-world full-stack application showcasing:

* Secure authentication and authorization
* Clean frontend–backend separation
* RESTful API design
* Database-driven application development

---

## 🚀 Key Features

### 🔹 Core Functionality

* **User Authentication** – Secure user registration and login
* **Task Management (CRUD)** – Create, view, update, delete tasks
* **Task Completion Toggle** – Mark tasks as completed via checkbox
* **Search Tasks** – Quickly filter tasks using keywords
* **User Data Isolation** – Tasks are visible only to the authenticated user

### 🔹 Security & Architecture

* **JWT Authentication** – Stateless and secure API authorization
* **Password Hashing** – Argon2 algorithm for modern password security
* **Form Validation** – Client-side and server-side validation
* **RESTful API Design** – Clean, scalable endpoint structure

---

## 🛠️ Technology Stack

| Layer            | Technology              | Description                                |
| ---------------- | ----------------------- | ------------------------------------------ |
| **Frontend**     | React (Vite)            | Component-based UI development             |
| **Styling**      | CSS                     | Custom styling from scratch                |
| **UI Utilities** | Bootstrap, Tailwind CSS | Responsive layouts and utility classes     |
| **Backend**      | FastAPI (Python)        | High-performance asynchronous REST API     |
| **Database**     | MySQL                   | Persistent relational database             |
| **ORM**          | SQLAlchemy              | Database abstraction and schema management |
| **Security**     | Argon2, JWT             | Password hashing and authentication        |

---

## 📁 Project Structure

```
full-stack-task-manager/
├── backend/
│   ├── venv/                   # Python virtual environment
│   ├── main.py                 # FastAPI app & API routes
│   ├── auth.py                 # JWT handling & password hashing
│   ├── models.py               # SQLAlchemy models (User, Task)
│   ├── schemas.py              # Pydantic request/response schemas
│   ├── database.py             # Database connection setup
│   └── requirements.txt        # Backend dependencies
│
└── frontend/
    ├── node_modules/           # Node dependencies
    ├── src/
    │   ├── components/         # Reusable UI components
    │   ├── AuthContext.jsx     # Global authentication state
    │   ├── Login.jsx           # Login page
    │   ├── Register.jsx        # Registration page
    │   └── index.css           # Global styles
    └── package.json            # Frontend dependencies
```

---

## ⚙️ Installation & Setup

### ✅ Prerequisites

Ensure the following are installed:

* **Python 3.8+**
* **Node.js 16+**
* **MySQL Server** (local or remote)

---

### 🔹 Step 1: Clone the Repository

```bash
git clone https://github.com/Sowmya14aa/full-stack-task-manager.git
cd full-stack-task-manager
```

---

### 🔹 Step 2: Backend Setup

#### Backend Dependencies (`backend/requirements.txt`)

```
fastapi
uvicorn
sqlalchemy
mysql-connector-python
pydantic
passlib[argon2]
python-jose[cryptography]
python-multipart
```

#### Setup Commands

```bash
cd backend

python -m venv venv

# Activate virtual environment
# Windows: .\venv\Scripts\activate
# macOS/Linux: source venv/bin/activate

pip install -r requirements.txt
```

---

### 🔹 Step 3: Database Configuration (MySQL)

Update the database connection string in `database.py`:

```python
SQLALCHEMY_DATABASE_URL = "mysql+mysqlconnector://<USER>:<PASSWORD>@<HOST>/<DB_NAME>"

# Example (Local)
# mysql+mysqlconnector://root:password@localhost/task_db
```

---

### 🔹 Step 4: Run Backend Server

```bash
uvicorn main:app --reload
```

Backend will run at:
👉 `http://127.0.0.1:8000`

---

### 🔹 Step 5: Run Frontend Server

```bash
cd ../frontend
npm install
npm run dev
```

Frontend will run at:
👉 `http://localhost:5173`

---

## ✅ Final Notes

* The backend automatically creates database tables on startup
* JWT-based authentication ensures secure API access
* Clean separation between frontend and backend improves scalability

This project demonstrates real-world full-stack development practices suitable for internships, interviews, and portfolio presentation.
