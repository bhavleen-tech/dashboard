export interface SalesData {
  year: number;
  totalSales: number;
  salesByMonth: MonthlySales[];
}

export interface MonthlySales {
  month: string;
  sales: number;
}