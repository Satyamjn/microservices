import users from "../models/userModel.js";
import jwt from "jsonwebtoken";

export const signup = (req, res) => {
  const { email, password } = req.body;
  users.push({ email, password });
  res.json({ message: "User registered" });
};

export const login = (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ email }, "secret", { expiresIn: "1h" });
  res.json({ token });
};
