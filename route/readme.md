
# MyWebsite

A modern, responsive website built using HTML, CSS, JavaScript, Node.js and Express.js.

## 🚀 Project Overview

MyWebsite is a web application that includes:

- Responsive website design
- Interactive navigation bar
- Smooth scrolling
- Contact form validation
- Node.js backend server
- REST API integration
- Product management system
- Product search functionality
- Environment variable configuration

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- REST API

### Development Tools
- Visual Studio Code
- npm
- Postman
- Git and GitHub

## 📁 Project Structure

MyWebsite/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── routes/
│   ├── homeRoutes.js
│   ├── contactRoutes.js
│   ├── aboutRoutes.js
│   └── products.js
│
├── server.js
├── package.json
├── package-lock.json
├── .env
├── .gitignore
└── README.md

## ⚙️ Installation

### Step 1: Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### Step 2: Open Project Folder

```bash
cd MyWebsite
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=3000
NODE_ENV=development
WEBSITE_NAME=MyWebsite
WEBSITE_URL=http://localhost:3000
MONGODB_URI=
JWT_SECRET=replace_with_a_long_random_secret
EMAIL_USER=
EMAIL_PASSWORD=
```

### Step 5: Start the Server

```bash
npm start
```

### Step 6: Open Website

Visit:

http://localhost:3000

## 🌐 API Endpoints

### Home API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api | Home API |
| GET | /api/health | Server health check |

### Contact API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/contact | Contact API information |
| POST | /api/contact | Submit contact form |

### About API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/about | Get website information |

### Products API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get product by ID |
| POST | /api/products | Add a new product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |
| GET | /api/products/search/:name | Search products |

## 📦 Product API Example

### Add Product

Endpoint:

POST /api/products

Request Body:

```json
{
  "name": "Smart Watch",
  "description": "Modern smart watch",
  "price": 3500,
  "category": "Electronics",
  "stock": 25
}
```

### Example Response

```json
{
  "success": true,
  "message": "Product added successfully",
  "product": {
    "id": 4,
    "name": "Smart Watch",
    "description": "Modern smart watch",
    "price": 3500,
    "category": "Electronics",
    "stock": 25
  }
}
```

## 🧪 Testing

You can test the API endpoints using:

- Postman
- Thunder Client
- Web Browser (for GET requests)

Make sure your server is running before testing.

## 🔒 Security

- Keep sensitive credentials in `.env`.
- Never upload `.env` to GitHub.
- Use `.gitignore` to protect environment variables.
- Validate user input before processing requests.
- Use HTTPS when deploying publicly.

## 📌 Future Improvements

- MongoDB database integration
- User registration and login
- Authentication and authorization
- Shopping cart functionality
- Online payment integration
- Admin dashboard
- Product image uploads
- Email notifications

## 👨‍💻 Author

Developer: Your Name

Project: MyWebsite

## 📄 License

This project is licensed under the ISC License.

---

**Thank you for visiting MyWebsite!**
