import React, { useState } from 'react';
import FilterInput from '../molecules/FilterInput';
import SalesLineChart from '../charts/SalesLineChart';
import SalesBarChart from '../charts/SalesBarChart';
import SalesPieChart from '../charts/SalesPieChart';
import useFetchSales from '../../hooks/useFetchSales';
import { SalesData } from '../../types/sales';

type ChartType = 'line' | 'bar' | 'pie';

const DashboardPanel: React.FC = () => {
    const [threshold, setThreshold] = useState<number>(0);
    const [chartType, setChartType] = useState<ChartType>('line');
    const { salesData, loading, error } = useFetchSales();

    const filteredData = salesData?.filter(data =>
        data.totalSales >= threshold
    );

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error loading sales data</div>;

    const renderChart = () => {
        switch (chartType) {
            case 'line':
                return <SalesLineChart data={filteredData} />;
            case 'bar':
                return <SalesBarChart data={filteredData} />;
            case 'pie':
                return <SalesPieChart data={filteredData} />;
            default:
                return <SalesLineChart data={filteredData} />;
        }
    };

    return (
        <div className="p-4">
            <FilterInput
                threshold={threshold}
                onThresholdChange={setThreshold}
            />
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Chart Type</label>
                <select
                    value={chartType}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setChartType(e.target.value as ChartType)}
                    className="border p-2 rounded"
                >
                    <option value="line">Line Chart</option>
                    <option value="bar">Bar Chart</option>
                    <option value="pie">Pie Chart</option>
                </select>
            </div>
            <div className="mt-4">
                {renderChart()}
            </div>
        </div>
    );
};

export default DashboardPanel;
