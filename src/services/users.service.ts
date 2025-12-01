import { prisma } from "../db/prisma";

export const usersService = {
  async getAllUsers() {
    return prisma.user.findMany({
      select: { id: true, email: true, name: true, role: true },
    });
  },

  async getUserById(id: number) {
    return prisma.user.findUnique({
      where: { id },
      select: { id: true, email: true, name: true, role: true },
    });
  },

  async updateUserRole(userId: number, role: string) {
    return prisma.user.update({
      where: { id: userId },
      data: { role },
      select: { id: true, email: true, role: true },
    });
  },
};
