const express = require("express");

const router = express.Router();

const {
  saveCache,
  getCache,
} = require("../controllers/cache.controller");

const verifyToken = require("../middleware/auth.middleware");

router.post("/cache", verifyToken, saveCache);

router.get("/cache", getCache);

module.exports = router;