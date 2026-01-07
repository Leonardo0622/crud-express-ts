import { Router, Request, Response } from "express";
import {
  CreateUser,
  getUsers,
  getUserId,
  deleteUse
} from "../services/user.services";

const router = Router();

/**
 * CREATE USER
 * POST /users
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "name and email required" });
    }

    const user = await CreateUser(name, email);
    res.status(201).json(user);
  } catch {
    res.status(500).json({ message: "Error creating user" });
  }
});

/**
 * GET ALL USERS
 * GET /users
 */
router.get("/", async (_req: Request, res: Response) => {
  try {
    const users = await getUsers();
    res.json(users);
  } catch {
    res.status(500).json({ message: "Error fetching users" });
  }
});

/**
 * GET USER BY ID
 * GET /users/:id
 */
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const user = await getUserId(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch {
    res.status(500).json({ message: "Error fetching user" });
  }
});

/**
 * DELETE USER
 * DELETE /users/:id
 */
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const deleted = await deleteUse(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch {
    res.status(500).json({ message: "Error deleting user" });
  }
});

export default router;
