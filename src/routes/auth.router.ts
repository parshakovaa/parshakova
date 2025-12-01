import { Router } from 'express';
import { AuthService } from '../services/auth.service';

const router = Router();

// Регистрация
router.post('/register', async (req, res) => {
  try {
    const result = await AuthService.register(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// Логин
router.post('/login', async (req, res) => {
  try {
    const result = await AuthService.login(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
