import express from 'express';
import { config } from 'dotenv';

import healthRouter from './routes/health.router';
import todosRouter from './routes/todos.router';
import authRouter from './routes/auth.router';
import productsRouter from './routes/products.router';
import cartRouter from './routes/cart.router';
import usersRouter from './routes/users.router'; 

config(); // читает .env

export function buildApp() {
  const app = express();

  app.use(express.json());

  // Роуты
  app.use('/health', healthRouter);
  app.use('/api/todos', todosRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/products', productsRouter);
  app.use('/api/cart', cartRouter);
  app.use('/api/users', usersRouter);

  // 404
  app.use((req, res) => res.status(404).json({ error: 'Not Found' }));

  // Ошибки
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  app.use(
    (
      err: unknown,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction,
    ) => {
      console.error(err);
      res.status(500).json({ error: 'Internal Server Error' });
    },
  );

  return app;
}

