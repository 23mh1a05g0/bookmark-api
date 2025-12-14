# 📌 Bookmark REST API

A simple and reliable REST API for managing personal bookmarks.  
This project demonstrates **core backend fundamentals** such as RESTful API design, CRUD operations, input validation, error handling, and data persistence using SQLite.

The API allows users to create, retrieve, update, and delete bookmarked URLs without the complexity of authentication or user management, making it ideal for learning and evaluation purposes.

---

## 🚀 Features

- RESTful API design
- CRUD operations for bookmarks
- Input validation (URL format, required fields)
- Proper HTTP status codes
- SQLite-based data persistence
- Clean project structure (separation of concerns)
- JSON-based request and response handling

---

## 🛠️ Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** SQLite (file-based)
- **Environment Config:** dotenv
- **Development Tool:** nodemon

---

## 📁 Project Structure

bookmark-api/
│
├── src/
│ ├── app.js # Express app configuration
│ ├── server.js # Server startup
│ │
│ ├── routes/
│ │ └── bookmark_routes.js # API routes
│ │
│ ├── controllers/
│ │ └── bookmark.controller.js # Business logic
│ │
│ ├── models/
│ │ └── bookmark.model.js # Database queries
│ │
│ ├── db/
│ │ └── database.js # SQLite initialization
│ │
│ └── utils/
│ └── validateUrl.js # URL validation helper
│
├── .env
├── .gitignore
├── package.json
└── README.md


---

## ⚙️ Setup & Installation

### 1️⃣ Prerequisites
Make sure you have the following installed:
- Node.js (v18+ recommended)
- npm

Check versions:
node -v
npm -v

Clone the Repository
git clone <your-repo-url>
cd bookmark-api

Install Dependencies
npm install

## Environment Configuration
Create a .env file in the root directory:

PORT=3000
DB_PATH=./bookmarks.db

The SQLite database and tables are automatically created when the server starts.

## Running the Application
# Development Mode
npm run dev

# Production Mode
npm start

# Server runs at:
http://localhost:3000

## Create Bookmark

## POST /bookmarks

Request Body

{
  "url": "https://google.com",
  "title": "Google",
  "description": "Search engine"
}


Success Response – 201 Created

{
  "id": 1,
  "url": "https://google.com",
  "title": "Google",
  "description": "Search engine",
  "created_at": "2025-12-14T10:30:00Z"
}


Error – 400 Bad Request

{
  "error": "Invalid URL format"
}

## Get All Bookmarks

## GET /bookmarks

Success Response – 200 OK

[
  {
    "id": 1,
    "url": "https://google.com",
    "title": "Google",
    "description": "Search engine",
    "created_at": "2025-12-14T10:30:00Z"
  }
]

## Get Bookmark by ID

## GET /bookmarks/:id

Success Response – 200 OK

{
  "id": 1,
  "url": "https://google.com",
  "title": "Google",
  "description": "Search engine",
  "created_at": "2025-12-14T10:30:00Z"
}


Error – 404 Not Found

{
  "error": "Bookmark not found"
}

## Update Bookmark

## PUT /bookmarks/:id

Request Body

{
  "url": "https://www.google.com",
  "title": "Google Search",
  "description": "Updated description"
}


Success Response – 200 OK

{
  "id": 1,
  "url": "https://www.google.com",
  "title": "Google Search",
  "description": "Updated description",
  "created_at": "2025-12-14T10:30:00Z"
}

## Delete Bookmark

DELETE /bookmarks/:id

Success Response – 204 No Content

(No response body)

Error – 404 Not Found

{
  "error": "Bookmark not found"
}

## 🧪 Testing

Postman / Thunder Client → POST, PUT, DELETE
Chrome Browser → GET requests
/bookmarks
/bookmarks/:id

## ✅ Expected Outcomes

Fully functional REST API
Persistent data storage
Proper validation and error handling
Clean backend architecture
Industry-standard HTTP responses

## 🏁Conclusion

This project demonstrates strong backend fundamentals and follows real-world best practices for REST API development.
It is suitable for academic evaluation, internships, and entry-level backend roles.