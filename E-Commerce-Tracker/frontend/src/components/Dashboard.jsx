import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { Package, AlertTriangle, DollarSign } from 'lucide-react';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function Dashboard({ products }) {
    const lowStockProducts = products.filter(p => p.quantity <= p.threshold);
    const totalItems = products.reduce((acc, p) => acc + p.quantity, 0);
    const totalValue = products.reduce((acc, p) => acc + (p.price * p.quantity), 0);

    const chartData = {
        labels: products.map(p => p.name),
        datasets: [
            {
                label: 'Stock Quantity',
                data: products.map(p => p.quantity),
                backgroundColor: products.map(p => p.quantity <= p.threshold ? 'rgba(239, 68, 68, 0.7)' : 'rgba(59, 130, 246, 0.7)'),
                borderColor: products.map(p => p.quantity <= p.threshold ? 'rgb(239, 68, 68)' : 'rgb(59, 130, 246)'),
                borderWidth: 1,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                display: false,
            },
            title: {
                display: true,
                text: 'Inventory Levels by Product',
                font: {
                    size: 16,
                    weight: 'normal'
                }
            },
        },
        scales: {
            y: {
                beginAtZero: true,
            },
        },
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6 flex items-center">
                    <div className="bg-blue-100 p-3 rounded-full mr-4">
                        <Package className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Products</p>
                        <p className="text-2xl font-bold text-gray-800">{products.length} <span className="text-sm font-normal text-gray-500">({totalItems} items)</span></p>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 flex items-center">
                    <div className="bg-green-100 p-3 rounded-full mr-4">
                        <DollarSign className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Value</p>
                        <p className="text-2xl font-bold text-gray-800">${totalValue.toFixed(2)}</p>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 flex items-center">
                    <div className="bg-red-100 p-3 rounded-full mr-4">
                        <AlertTriangle className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Low Stock Alerts</p>
                        <p className="text-2xl font-bold text-gray-800">{lowStockProducts.length}</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 h-96">
                {products.length > 0 ? (
                    <Bar options={chartOptions} data={chartData} />
                ) : (
                    <div className="h-full flex items-center justify-center text-gray-400">
                        No data to display
                    </div>
                )}
            </div>
        </div>
    );
}
