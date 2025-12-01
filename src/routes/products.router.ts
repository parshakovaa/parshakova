import { Router } from 'express';
import { ProductsService } from '../services/products.service';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Получить все товары
router.get('/', async (req, res) => {
  const products = await ProductsService.getAll();
  res.json(products);
});

// Создание товара (только менеджер)
router.post('/', authMiddleware, async (req: any, res) => {
  if (req.userRole !== 'manager') return res.status(403).json({ error: 'Forbidden' });
  const product = await ProductsService.create(req.body);
  res.json(product);
});

// Обновление товара
router.put('/:id', authMiddleware, async (req: any, res) => {
  if (req.userRole !== 'manager') return res.status(403).json({ error: 'Forbidden' });
  const product = await ProductsService.update(+req.params.id, req.body);
  res.json(product);
});

// Удаление товара
router.delete('/:id', authMiddleware, async (req: any, res) => {
  if (req.userRole !== 'manager') return res.status(403).json({ error: 'Forbidden' });
  const product = await ProductsService.delete(+req.params.id);
  res.json({ message: 'Deleted' });
});

export default router;
