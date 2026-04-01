import { Request, Response, NextFunction } from 'express';
import { prisma } from '../utils/db';

export const createRecord = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { amount, type, category, date, notes } = req.body;
    const userId = (req as any).user.id;
    const record = await prisma.record.create({
      data: { amount, type, category, date: new Date(date), notes, userId },
    });
    res.status(201).json(record);
  } catch (error) {
    next(error);
  }
};

export const getRecords = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { type, category } = req.query;
    const filters: any = {};
    if (type) filters.type = String(type);
    if (category) filters.category = String(category);

    const records = await prisma.record.findMany({ where: filters });
    res.json(records);
  } catch (error) {
    next(error);
  }
};

export const updateRecord = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const data = req.body;
    if (data.date) data.date = new Date(data.date);
    const record = await prisma.record.update({ where: { id }, data });
    res.json(record);
  } catch (error) {
    next(error);
  }
};

export const deleteRecord = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await prisma.record.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};