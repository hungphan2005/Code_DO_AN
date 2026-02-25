require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// ===== API ROUTES =====
app.use("/api/users", require("./routes/userRoutes"));

// ===== SERVE FRONTEND =====
const clientPath = path.join(__dirname, "client", "dist");

app.use(express.static(clientPath));

// Fallback cho SPA (React/Vite)
app.use((req, res, next) => {
  if (req.method !== "GET") return next();
  res.sendFile(path.join(clientPath, "index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});