import { useEffect, useState } from 'react';
import { SalesData } from '../types/sales';

const useFetchSales = () => {
    const [salesData, setSalesData] = useState<SalesData[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchSalesData = async () => {
            try {
                const response = await fetch('/api/sales');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data: SalesData[] = await response.json();
                setSalesData(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        };

        fetchSalesData();
    }, []);

    return { salesData, loading, error };
};

export default useFetchSales;
