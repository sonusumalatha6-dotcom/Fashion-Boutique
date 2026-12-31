
// ==========================================
// IMPORT REQUIRED MODULES
// ==========================================

const express = require("express");
const path = require("path");

// Create Express application
const app = express();

// Set server port
const PORT = process.env.PORT || 3000;


// ==========================================
// MIDDLEWARE
// ==========================================

// Parse JSON data
app.use(express.json());

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));


// ==========================================
// HOME ROUTE
// ==========================================

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "public", "index.html"));

});


// ==========================================
// API HOME ROUTE
// ==========================================

app.get("/api", (req, res) => {

    res.json({
        success: true,
        message: "Welcome to the Website API!",
        status: "Server is running"
    });

});


// ==========================================
// CONTACT FORM API
// ==========================================

app.post("/api/contact", (req, res) => {

    const { name, email, message } = req.body;

    // Check required fields
    if (!name || !email || !message) {

        return res.status(400).json({
            success: false,
            message: "Please fill in all fields."
        });

    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        return res.status(400).json({
            success: false,
            message: "Please enter a valid email address."
        });

    }

    // Display submitted contact information
    console.log("New Contact Form Submission");

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    // Send response
    res.status(200).json({

        success: true,

        message: "Thank you! Your message has been received."

    });

});


// ==========================================
// ABOUT API
// ==========================================

app.get("/api/about", (req, res) => {

    res.json({

        website: "My Website",

        description: "A modern and responsive website.",

        technology: [
            "HTML",
            "CSS",
            "JavaScript",
            "Node.js",
            "Express.js"
        ]

    });

});


// ==========================================
// 404 ERROR HANDLING
// ==========================================

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "Page or API route not found."

    });

});


// ==========================================
// SERVER ERROR HANDLING
// ==========================================

app.use((err, req, res, next) => {

    console.error("Server Error:", err.message);

    res.status(500).json({

        success: false,

        message: "Internal server error."

    });

});


// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {

    console.log("----------------------------------");

    console.log("Website Server Started Successfully!");

    console.log(`Server running at http://localhost:${PORT}`);

    console.log("----------------------------------");

});
