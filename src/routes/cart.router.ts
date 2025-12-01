import { Router, Request, Response } from "express";
import { cartService } from "../services/cart.service";
import { authMiddleware } from "../middlewares/auth.middleware";

interface AuthRequest extends Request {
  userId?: number;
  userRole?: string;
}

const router = Router();

// Просмотр корзины
router.get("/", authMiddleware, async (req: AuthRequest, res: Response) => {
  const cart = await cartService.getCart(req.userId!);
  res.json(cart);
});

// Добавление в корзину
router.post("/add", authMiddleware, async (req: AuthRequest, res: Response) => {
  const { productId, quantity } = req.body;
  const item = await cartService.addToCart(req.userId!, productId, quantity);
  res.json(item);
});

// Оформление корзины
router.post("/checkout", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const order = await cartService.checkoutCart(req.userId!);
    res.json(order);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// Получение всех заказов для менеджера
router.get("/manager/orders", authMiddleware, async (req: AuthRequest, res: Response) => {
  if (req.userRole !== "manager") {
    return res.status(403).json({ message: "Forbidden" });
  }
  const orders = await cartService.getOrdersForManager();
  res.json(orders);
});

// Обновление статуса заказа (только менеджер)
router.patch("/orders/:id/status", authMiddleware, async (req: AuthRequest, res: Response) => {
  if (req.userRole !== "manager") {
    return res.status(403).json({ message: "Forbidden" });
  }
  const orderId = Number(req.params.id); 
  if (isNaN(orderId)) return res.status(400).json({ message: "Invalid order ID" });

  const { status } = req.body;
  const updatedOrder = await cartService.updateOrderStatus(orderId, status);
  res.json(updatedOrder);
});

export default router;
