import { Request, Response, NextFunction } from 'express';
import { prisma } from '../utils/db';

export const getSummary = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const records = await prisma.record.findMany();
    
    let totalIncome = 0;
    let totalExpenses = 0;
    const categoryTotals: Record<string, number> = {};

    // We explicitly define the shape of 'r' inline to bypass the Prisma cache issue
    records.forEach((r: { type: string; amount: number; category: string }) => {
      if (r.type === 'INCOME') totalIncome += r.amount;
      if (r.type === 'EXPENSE') totalExpenses += r.amount;

      if (!categoryTotals[r.category]) categoryTotals[r.category] = 0;
      categoryTotals[r.category] += r.amount;
    });

    res.json({
      totalIncome,
      totalExpenses,
      netBalance: totalIncome - totalExpenses,
      categoryTotals
    });
  } catch (error) {
    next(error);
  }
};