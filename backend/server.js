// Load environment variables from the .env file.
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const dns = require("dns");
dns.setServers(['1.1.1.1'],['8.8.8.8']);

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");

const app = express();

// Connect to MongoDB before serving requests.
connectDB();

// Core middleware.
app.use(cors());
app.use(express.json());

// Health check route.
app.get("/", (req, res) => {
  res.json({ message: "Job Tracker API is running..." });
});

// Feature routes.
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);

// Fallback for unknown routes.
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
