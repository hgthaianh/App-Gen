import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

function App() {
    const [prices, setPrices] = useState(null);
    const [selectedCoin, setSelectedCoin] = useState('bitcoin');
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPrices();
        const interval = setInterval(fetchPrices, 60000); // 1 minute
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        fetchHistory();
    }, [selectedCoin]);

    const fetchPrices = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/prices');
            setPrices(data);
        } catch (err) {
            console.error('Failed to fetch prices', err);
        }
    };

    const fetchHistory = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get(`http://localhost:5000/api/history/${selectedCoin}?days=7`);
            const formattedData = data.prices.map(item => {
                const date = new Date(item[0]);
                return {
                    time: `${date.getMonth() + 1}/${date.getDate()}`,
                    price: item[1]
                };
            });
            setHistory(formattedData);
        } catch (err) {
            console.error('Failed to fetch history', err);
        } finally {
            setLoading(false);
        }
    };

    if (!prices) {
        return <div className="loading">Initializing Dashboard...</div>;
    }

    return (
        <div className="dashboard-container">
            <h1 className="header">Crypto Price Dashboard</h1>

            <div className="price-cards">
                {Object.entries(prices).map(([id, info]) => (
                    <div
                        key={id}
                        className={`card ${selectedCoin === id ? 'selected' : ''}`}
                        onClick={() => setSelectedCoin(id)}
                    >
                        <h3>{id}</h3>
                        <p className="price">${info.usd.toLocaleString()}</p>
                        <p className={`change ${info.usd_24h_change >= 0 ? 'positive' : 'negative'}`}>
                            {info.usd_24h_change > 0 ? '+' : ''}{info.usd_24h_change.toFixed(2)}%
                        </p>
                    </div>
                ))}
            </div>

            <div className="chart-container">
                <h2>{selectedCoin} - 7 Day Trend</h2>
                <div style={{ width: '100%', height: 400 }}>
                    {loading ? (
                        <div className="loading">Loading chart...</div>
                    ) : (
                        <ResponsiveContainer>
                            <LineChart data={history} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="time" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" domain={['auto', 'auto']} tickFormatter={(value) => `$${value}`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                                    itemStyle={{ color: '#38bdf8' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="price"
                                    stroke="#38bdf8"
                                    strokeWidth={3}
                                    dot={false}
                                    activeDot={{ r: 8 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
