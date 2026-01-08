# 💰 Expense Tracker API

A **robust backend API** for managing personal expenses with a simple frontend interface for demonstration. Users can **sign up, log in, and track their expenses** securely with **JWT authentication**. Built with **Node.js, Express, and MongoDB**, this API supports full CRUD operations and flexible filtering by date ranges, making expense management effortless.

---

## 🎥 Demo

**Watch the full application demo here:**  
🎬 [Expense Tracker Demo Video](https://drive.google.com/file/d/1f6J2x2-Zx5aR2gOEOzpSflGFR54kZXF-/view?usp=sharing)

The demo showcases the complete API functionality including user authentication, expense management, filtering capabilities, and the simple UI built to demonstrate the backend features.

---

## ✨ Features

### 🔐 Authentication & Security
- **User Registration** with secure password hashing using Bcrypt
- **JWT-based Authentication** for protected routes and sessions
- **Token-based Authorization** to ensure users only access their own data

### 📊 Expense Management
- **Full CRUD Operations**: Create, Read, Update, and Delete expenses
- **Category Organization**: Classify expenses into predefined categories
- **User-specific Data**: Each user has their own isolated expense records

### 🔍 Advanced Filtering
- **Past Week**: View expenses from the last 7 days
- **Past Month**: Filter expenses from the last 30 days
- **Last 3 Months**: See expenses from the last 90 days
- **Custom Date Range**: Specify your own start and end dates for precise filtering

### 💼 Expense Categories
- Groceries 🛒
- Leisure 🎮
- Electronics 💻
- Utilities 💡
- Clothing 👕
- Health 🏥
- Others 📦

---

## 🛠️ Tech Stack

### Backend (Main Focus)
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Security:** Bcrypt for password hashing
- **Middleware:** Custom authentication and error handling middleware

### Frontend (Demo UI)
- **HTML5, CSS3, Vanilla JavaScript** - Simple interface to demonstrate backend functionality

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

### Setup Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/expense-tracker-api.git
   cd expense-tracker-api
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file in the root directory:**
   ```env
   MONGOURL=your_mongodb_connection_string
   JWTSECRET=your_jwt_secret_key
   PORT=8080
   ```

4. **Start the server:**
   ```bash
   npm run dev
   ```
   The API will be running at `http://localhost:8080`

5. **Access the demo UI:**
   Open `signup.html` in your browser to test the API functionality

---

## 📡 API Endpoints

### Authentication

- **POST /api/users/register** - Create a new user account and recieve JWT toekn
- **POST /api/users/login** - Authenticate user and receive JWT token

### Expense Management

All expense endpoints require JWT authentication via Authorization header.

- **GET /api/expenses/** - Retrieve all expenses for the authenticated user with optional filtering
- **POST /api/expenses/** - Add a new expense
- **PUT /api/expenses/:id** - Update an existing expense
- **DELETE /api/expenses/:id** - Delete an expense

### Filtering Options

The GET endpoint supports filtering through query parameters:
- `filter=week` - Get expenses from the past 7 days
- `filter=month` - Get expenses from the past 30 days
- `filter=3months` - Get expenses from the past 90 days
- `filter=custom&startDate=YYYY-MM-DD&endDate=YYYY-MM-DD` - Get expenses within custom date range

---

## 🔍 How Filtering Works

The filtering system allows users to view expenses within specific timeframes:

### Predefined Filters
- **Past Week** (`filter=week`): Returns expenses from the last 7 days
- **Past Month** (`filter=month`): Returns expenses from the last 30 days
- **Last 3 Months** (`filter=3months`): Returns expenses from the last 90 days

### Custom Filter
- **Custom Range** (`filter=custom`): Requires both `startDate` and `endDate` parameters

### Implementation
The backend calculates date ranges based on the current date and filters MongoDB documents using the `$gte` and `$lte` operators on the expense date field.

---

## 🔒 Security Features

- **Password Hashing**: All passwords are hashed using Bcrypt before storage
- **JWT Authentication**: Secure token-based authentication system
- **Protected Routes**: Middleware ensures only authenticated users access their data
- **Data Isolation**: Users can only view and modify their own expenses
- **Environment Variables**: Sensitive data stored securely in `.env` file

---

## 🚀 Usage Flow

1. **Register**: Create a new user account through the registration endpoint
2. **Login**: Authenticate and receive a JWT token
3. **Manage Expenses**: Use the token to create, read, update, or delete expenses
4. **Filter Data**: Apply date filters to analyze spending patterns

---

## 🎓 Key Learning Outcomes

This project demonstrates backend development proficiency in:
- ✅ Building RESTful APIs with Node.js and Express
- ✅ Database modeling and operations with MongoDB and Mongoose
- ✅ Implementing JWT-based authentication and authorization
- ✅ Creating secure backend applications with proper password handling
- ✅ CRUD operations with user-specific data isolation
- ✅ Complex data filtering with date ranges
- ✅ Error handling and input validation
- ✅ Middleware implementation for authentication

---


**Made with ❤️ by Habiba Abdelgowad**


## ⭐ Contact

For questions, suggestions, or feedback about the backend implementation, feel free to reach out!
