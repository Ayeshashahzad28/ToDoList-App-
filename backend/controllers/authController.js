const User = require("../models/User.js");

// Register
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({
      name,
      email,
      password // plain text
    });

    await user.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email}); 
    if (!user || user.password !== password) {
      return res.status(400).json({ message: "Invalid credentials" });
    } 

     res.json({ message: "Login successful", userId: user._id, name: user.name });
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" });
  }
};