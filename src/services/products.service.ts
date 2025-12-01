import { prisma } from '../db/prisma';

export class ProductsService {
  static async getAll() {
    return prisma.product.findMany();
  }

  static async getById(id: number) {
    return prisma.product.findUnique({ where: { id } });
  }

  static async create(data: { name: string; description?: string; price: number; stock: number }) {
    return prisma.product.create({ data });
  }

  static async update(id: number, data: { name?: string; description?: string; price?: number; stock?: number }) {
    return prisma.product.update({ where: { id }, data });
  }

  static async delete(id: number) {
    return prisma.product.delete({ where: { id } });
  }
}
