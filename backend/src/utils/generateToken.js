const jwt = require("jsonwebtoken");

const generateToken = (id, role, isFirstLogin = false) => {
  return jwt.sign(
    {
      id,
      role,
      isFirstLogin,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: isFirstLogin ? "15m" : (process.env.JWT_EXPIRES_IN || "15m"),
    }
  );
};

const generateResetPasswordToken = (id, role , purpose) => {
  return jwt.sign(
    {
      id,
      role,
      purpose
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "15m",
    }
  );
};



module.exports = {generateToken , generateResetPasswordToken}