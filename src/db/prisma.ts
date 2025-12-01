// src/db/prisma.ts
import { PrismaClient } from '@prisma/client';

// Создаем экземпляр PrismaClient
export const prisma = new PrismaClient();

// Функция для подключения к базе данных
export async function connectDB() {
  try {
    await prisma.$connect();
    console.log('Database connected');
  } catch (error) {
    console.error('Database connection error:', error);
    throw error;
  }
}

// Функция для отключения от базы данных
export async function disconnectDB() {
  try {
    await prisma.$disconnect();
    console.log('Database disconnected');
  } catch (error) {
    console.error('Error disconnecting database:', error);
    throw error;
  }
}
