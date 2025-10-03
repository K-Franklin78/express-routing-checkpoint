// Import Express
const express = require("express");
const path = require("path");

// Import custom middleware
const workingHoursMiddleware = require("./middleware/workingHours");

// Create Express app
const app = express();
const PORT = 3000;

// Middleware to serve static files (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Apply working hours middleware to all routes
app.use(workingHoursMiddleware);

// Route: Home Page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

// Route: Our Services Page
app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

// Route: Contact Us Page
app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

// 404 Error Handler (if route not found)
app.use((req, res) => {
  res.status(404).send("<h1>404 - Page Not Found</h1>");
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log(`📅 Current time: ${new Date().toLocaleString()}`);
});
