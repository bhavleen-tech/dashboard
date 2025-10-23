import React from 'react';
import useFetchSales from '../../hooks/useFetchSales';
import SalesLineChart from '../charts/SalesLineChart';
import SalesBarChart from '../charts/SalesBarChart';
import SalesPieChart from '../charts/SalesPieChart';

const SalesOverview: React.FC = () => {
    const { salesData, loading, error } = useFetchSales();

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error loading sales data</div>;

    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">Sales Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-white shadow-md rounded-lg p-4">
                    <h3 className="font-semibold">Sales Line Chart</h3>
                    <SalesLineChart data={salesData} />
                </div>
                <div className="bg-white shadow-md rounded-lg p-4">
                    <h3 className="font-semibold">Sales Bar Chart</h3>
                    <SalesBarChart data={salesData} />
                </div>
                <div className="bg-white shadow-md rounded-lg p-4">
                    <h3 className="font-semibold">Sales Pie Chart</h3>
                    <SalesPieChart data={salesData} />
                </div>
            </div>
        </div>
    );
};

export default SalesOverview;