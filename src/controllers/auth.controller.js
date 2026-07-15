const userModel = require("../models/user.model");
const jwt = require('jsonwebtoken');



async function registerUser(req, res) {
  const { name, email, password } = req.body;

  const existingUser = await userModel.findOne({ email });
  if (existingUser) {
    return res.status(409).json({ message: "User already exists" });
  }

  const user = await userModel.create({
    name,
    email,
    password
  });
  const token = jwt.sign({
    id: user.id
  }, process.env.JWT_SECRET);

  res.cookie("token", token);

  res.status(201).json({
    message: "User registered successfully",
    token
  });

}


module.exports = { registerUser };
