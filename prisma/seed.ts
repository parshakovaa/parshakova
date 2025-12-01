import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const todos = [
    { title: 'learn ts' },
    { title: 'wire prisma' },
  ];

  for (const todo of todos) {
    const existing = await prisma.todo.findFirst({ where: { title: todo.title } });
    if (!existing) {
      await prisma.todo.create({ data: todo });
    }
  }
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
