import { Router } from "express";
import { usersService } from "../services/users.service";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// Получить всех пользователей (только менеджер)
router.get("/", authMiddleware, async (req, res) => {
  if (req.userRole !== "manager") return res.status(403).json({ message: "Forbidden" });
  const users = await usersService.getAllUsers();
  res.json(users);
});

// Получить пользователя по ID (доступно самому пользователю или менеджеру)
router.get("/:id", authMiddleware, async (req, res) => {
  const userId = Number(req.params.id);
  if (req.userId !== userId && req.userRole !== "manager") return res.status(403).json({ message: "Forbidden" });
  const user = await usersService.getUserById(userId);
  res.json(user);
});

// Изменение роли пользователя (только менеджер)
router.patch("/:id/role", authMiddleware, async (req, res) => {
  if (req.userRole !== "manager") return res.status(403).json({ message: "Forbidden" });
  const userId = Number(req.params.id);
  const { role } = req.body;
  const updatedUser = await usersService.updateUserRole(userId, role);
  res.json(updatedUser);
});

export default router;
