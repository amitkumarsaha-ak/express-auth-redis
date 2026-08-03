const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/generateToken");

const user = {
  id: 1,
  email: "student@gmail.com",
  password: "123456",
};

const login = (req, res) => {
  const { email, password } = req.body;

  if (email !== user.email || password !== user.password) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  const payload = {
    id: user.id,
    email: user.email,
  };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
  });

  res.status(200).json({
    success: true,
    accessToken,
  });
};

const profile = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to your profile.",
  });
};

const logout = (req, res) => {
  res.clearCookie("refreshToken");

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

module.exports = {
  login,
  profile,
  logout,
};