import users from "../models/userModel.js";

export const getUsers = (req, res) => {
  res.json(users);
};

export const addUser = (req, res) => {
  users.push(req.body);
  res.json({ message: "User added" });
};
