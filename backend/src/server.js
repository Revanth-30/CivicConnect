
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

const app = express();

app.use(helmet());
app.use(cors({
  origin: "http://localhost:3000"
}));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to CivicConnect API",
    city: "Visakhapatnam",
    status: "Running"
  });
});

app.get("/api/v1/health", (req, res) => {
  res.json({
    success: true,
    message: "CivicConnect backend is healthy"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`CivicConnect API running on port ${PORT}`);
});
