import { prisma } from "../db/prisma";

export const cartService = {
  async getCart(userId: number) {
    return prisma.cart.findUnique({
      where: { userId },
      include: { items: { include: { product: true } } },
    });
  },

  async addToCart(userId: number, productId: number, quantity: number) {
    let cart = await prisma.cart.findUnique({ where: { userId } });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId },
      });
    }

    const existingItem = await prisma.cartItem.findFirst({
      where: { cartId: cart.id, productId },
    });

    if (existingItem) {
      return prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
      });
    }

    return prisma.cartItem.create({
      data: { cartId: cart.id, productId, quantity },
    });
  },

  async checkoutCart(userId: number) {
    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: { items: true },
    });

    if (!cart || cart.items.length === 0) {
      throw new Error("Cart is empty");
    }

    // Создаём заказ
    const order = await prisma.order.create({
      data: {
        userId,
        status: "pending",
        items: {
          create: cart.items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
        },
      },
    });

    // Очищаем корзину
    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });

    // Здесь можно добавить уведомление менеджеру, например, по email (пока просто возвращаем order)
    return order;
  },

  async getOrdersForManager() {
    return prisma.order.findMany({
      include: { items: { include: { product: true } }, user: true },
    });
  },

  // Добавляем обновление статуса заказа
  async updateOrderStatus(orderId: number, status: string) {
    return prisma.order.update({
      where: { id: orderId },
      data: { status },
      include: { items: { include: { product: true } }, user: true },
    });
  },
};
