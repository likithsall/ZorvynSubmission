import { Request, Response, NextFunction } from 'express';
import { prisma } from '../utils/db';

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, role: true, status: true },
    });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { role, status } = req.body;
    const user = await prisma.user.update({
      where: { id },
      data: { role, status },
      select: { id: true, email: true, role: true, status: true },
    });
    res.json(user);
  } catch (error) {
    next(error);
  }
};