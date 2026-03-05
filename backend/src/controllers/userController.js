import { createUser, listUsers } from "../services/userService.js";

export async function registerUser(req, res) {
  try {
    const user = await createUser(req.body);

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to create user" });
  }
}

export async function getUsers(req, res) {
  try {
    const users = await listUsers();

    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
}
