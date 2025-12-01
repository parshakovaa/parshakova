// src/index.ts
import { buildApp } from './app';
import { connectDB, disconnectDB } from './db/prisma';

const port = Number(process.env.PORT ?? 3000);
const app = buildApp();

async function start() {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server listening on http://localhost:${port}`);
    });
  } catch (err) {
    console.error('Failed to start app', err);
    await disconnectDB();
    process.exit(1);
  }
}

// Запуск сервера
start();

// Функция корректного завершения приложения
const stop = async () => {
  console.log('Stopping server...');
  await disconnectDB();
  process.exit(0);
};

// Обработчики сигналов для graceful shutdown
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
