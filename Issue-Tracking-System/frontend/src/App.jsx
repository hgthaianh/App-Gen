import React, { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function App() {
    const [issues, setIssues] = useState([]);
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        // Mock data if backend is offline
        const mockIssues = [
            { id: 1, title: 'Bug in login', priority: 'High', status: 'Open' },
            { id: 2, title: 'Add dark mode', priority: 'Medium', status: 'Resolved' },
            { id: 3, title: 'Fix CSS typo', priority: 'Low', status: 'Open' },
            { id: 4, title: 'Crash on load', priority: 'High', status: 'In Progress' }
        ];
        setIssues(mockIssues);
        processChartData(mockIssues);
    }, []);

    const processChartData = (data) => {
        const statuses = { 'Open': 0, 'In Progress': 0, 'Resolved': 0 };
        data.forEach(issue => {
            if (statuses[issue.status] !== undefined) statuses[issue.status]++;
        });
        setChartData(Object.keys(statuses).map(key => ({ name: key, count: statuses[key] })));
    };

    return (
        <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
            <h1>Issue Tracking System</h1>

            <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
                <div style={{ flex: 1 }}>
                    <h3>Project Analytics</h3>
                    <div style={{ width: '100%', height: 300, background: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                        <ResponsiveContainer>
                            <BarChart data={chartData}>
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="count" fill="#8884d8" name="Tickets" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div style={{ flex: 1 }}>
                    <h3>Recent Tickets</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #ddd' }}>
                                <th style={{ padding: '0.5rem' }}>Title</th>
                                <th>Priority</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {issues.map(issue => (
                                <tr key={issue.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '0.5rem' }}>{issue.title}</td>
                                    <td>{issue.priority}</td>
                                    <td>{issue.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
