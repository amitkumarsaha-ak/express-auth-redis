require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/auth.routes");
const cacheRoutes = require("./routes/cache.routes");
const redisClient = require("./config/redis");

const app = express();

app.use(express.json());
app.use(cookieParser());

(async () => {
  try {
    await redisClient.connect();
    console.log("Redis Connected");
  } catch (error) {
    console.error("Redis Connection Error:", error.message);
  }
})();

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Express.js Authentication API",
  });
});

app.use("/api", authRoutes);
app.use("/api", cacheRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});