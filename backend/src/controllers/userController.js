import { listUsers } from "../services/userService.js";

export async function getAllUsers(req, res) {
  try {
    const users = await listUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
