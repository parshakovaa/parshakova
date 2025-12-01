import { prisma } from '../db/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

interface RegisterInput {
  email: string;
  password: string;
  name?: string;
  role?: string; 
}

interface LoginInput {
  email: string;
  password: string;
}

export class AuthService {
  static async register({ email, password, name, role }: RegisterInput) {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new Error('Email already exists');

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, password: hashed, name, role: role || 'user' }, // роль по умолчанию 'user'
    });

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );

    return { user: { id: user.id, email: user.email, name: user.name, role: user.role }, token };
  }

  static async login({ email, password }: LoginInput) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error('Invalid credentials');

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new Error('Invalid credentials');

    const token = jwt.sign(
      { userId: user.id, role: user.role }, 
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );

    return { user: { id: user.id, email: user.email, name: user.name, role: user.role }, token };
  }
}
