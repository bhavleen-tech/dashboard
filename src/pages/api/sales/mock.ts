import type { NextApiRequest, NextApiResponse } from 'next';

type DataPoint = { month: string; value: number };

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function randomBase(seed: number): DataPoint[] {
  return months.map((m, i) => ({ month: m, value: Math.round((seed + Math.sin(i + seed) * 20) * (1 + Math.random() * 0.4)) }));
}

const data: Record<string, DataPoint[]> = {
  "2024": randomBase(200),
  "2023": randomBase(170),
  "2022": randomBase(140)
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const year = (req.query.year as string) || "2024";
  const yearData = data[year] ?? data["2024"];
  const totalSales = yearData.reduce((sum: number, point: DataPoint) => sum + point.value, 0);
  res.status(200).json({ year, totalSales, salesByMonth: yearData });
}
