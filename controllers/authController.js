const bcrypt = require("bcrypt");
const users = require("../users");
const { generateToken } = require("../utils/jwt");

// Register
const register = async (req, res) => {
  const { name, email, password, role } = req.body;

  // Check if user exists
  const exist = users.find((u) => u.email === email);
  if (exist) return res.status(400).json({ message: "User already exists" });

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = {
    id: users.length + 1,
    name,
    email,
    password: hashedPassword,
    role: role || "user",
  };

  users.push(user);

  res.status(201).json({ message: "User registered successfully" });
};

// Login
const login = async (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });

  const token = generateToken(user);

  res.json({ token });
};

// Dashboard
const dashboard = (req, res) => {
  res.json({ message: `Welcome ${req.user.id}, role: ${req.user.role}` });
};

// Admin route
const admin = (req, res) => {
  res.json({ message: `Admin access granted to ${req.user.id}` });
};

module.exports = { register, login, dashboard, admin };
