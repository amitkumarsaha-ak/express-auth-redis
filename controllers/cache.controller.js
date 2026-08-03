const redisClient = require("../config/redis");

const saveCache = async (req, res) => {
  const { title, message } = req.body;

  await redisClient.set(
    "cacheData",
    JSON.stringify({ title, message }),
    {
      EX: 300,
    }
  );

  res.status(200).json({
    success: true,
    message: "Data stored in Redis",
  });
};

const getCache = async (req, res) => {
  const data = await redisClient.get("cacheData");

  if (!data) {
    return res.status(404).json({
      success: false,
      message: "No cached data found.",
    });
  }

  res.status(200).json({
    success: true,
    data: JSON.parse(data),
  });
};

module.exports = {
  saveCache,
  getCache,
};