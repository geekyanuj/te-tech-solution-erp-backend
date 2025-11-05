const asyncHandler = require("express-async-handler");


// @desc Register a new user
// @route POST /api/users/register
// @access Public
const registerUser = asyncHandler(async (req, res) => {
  res.json({ message: "Register the user" });
});
  

// @desc Login a user
// @route POST /api/users/login
// @access Public
const loginUser = asyncHandler(async (req, res) => {
  res.json({ message: "Login the user" });
});

// @desc Get current user info
// @route GET /api/users/current
// @access Private (usually with JWT auth)
// (For now it's public since no middleware is applied)
const currentUser = asyncHandler(async (req, res) => {
  res.json({ message: "current user information" });
});


module.exports ={registerUser, loginUser, currentUser};