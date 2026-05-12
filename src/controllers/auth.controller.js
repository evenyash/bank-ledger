const userModel = require("../models/user.model");
const tokenBlacklistModel = require("../models/blacklist.model");
const jwt = require("jsonwebtoken");

// POST /api/auth/register
const userRegisterController = async (req, res) => {
  const { email, name, password } = req.body;

  const existingUser = await userModel.findOne({
    email: email,
  });

  if (existingUser) {
    return res.status(422).json({
      message: "User already exists!",
    });
  }

  const user = await userModel.create({
    email,
    name,
    password,
  });

  const token = jwt.sign(
    {
      userId: user._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );

  res.cookie("token", token);

  res.status(201).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
  });
};

// POST /api/auth/login
const userLoginController = async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }).select("+password");

  if (!user) {
    return res.status(401).json({
      message: "Invalid Email address or Password!",
    });
  }

  const isValidPassword = await user.comparePassword(password);

  if (!isValidPassword) {
    return res.status(401).json({
      message: "Invalid Email address or Password!",
    });
  }

  const token = jwt.sign(
    {
      userId: user._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );

  res.cookie("token", token);

  res.status(200).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  });
};

// POST /api/auth/logout
const userLogoutController = async (req, res) => {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (token) {
    await tokenBlacklistModel.create({ token });
  }

  res.clearCookie("token");

  return res.status(200).json({
    message: "User logged out successfully!",
  });
};

module.exports = {
  userRegisterController,
  userLoginController,
  userLogoutController,
};
