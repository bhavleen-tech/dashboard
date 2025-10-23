import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    const allYears = ["2022", "2023", "2024"];
    const salesData = allYears.map(year => {
        const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
        const randomBase = (seed: number) => months.map((m, i) => ({ month: m, value: Math.round((seed + Math.sin(i + seed) * 20) * (1 + Math.random() * 0.4)) }));
        const yearData = randomBase(year === "2024" ? 200 : year === "2023" ? 170 : 140);
        const totalSales = yearData.reduce((sum, point) => sum + point.value, 0);
        return { year: parseInt(year), totalSales, salesByMonth: yearData };
    });
    res.status(200).json(salesData);
}
