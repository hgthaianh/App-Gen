import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, PlusCircle, Dumbbell, History } from 'lucide-react';

const API_URL = 'http://localhost:8000';

function App() {
    const [logs, setLogs] = useState([]);
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        exercise: '',
        sets: '',
        reps: '',
        weight: ''
    });

    const fetchData = async () => {
        try {
            const logsRes = await fetch(`${API_URL}/logs/`);
            const logsData = await logsRes.json();
            setLogs(logsData);

            const statsRes = await fetch(`${API_URL}/stats/weekly/`);
            const statsData = await statsRes.json();
            setStats(statsData);

            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch data", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await fetch(`${API_URL}/logs/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    date: formData.date,
                    exercise: formData.exercise,
                    sets: parseInt(formData.sets),
                    reps: parseInt(formData.reps),
                    weight: formData.weight ? parseFloat(formData.weight) : null
                })
            });
            fetchData();
            setFormData({
                ...formData,
                exercise: '',
                sets: '',
                reps: '',
                weight: ''
            });
        } catch (error) {
            console.error("Failed to submit log", error);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 p-6 font-sans">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* Header */}
                <header className="flex items-center space-x-4 mb-10 border-b border-slate-800 pb-6">
                    <div className="bg-indigo-500 p-3 rounded-2xl shadow-lg shadow-indigo-500/30">
                        <Activity className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                            Fitness Log
                        </h1>
                        <p className="text-slate-400 mt-1">Track your daily exercises & visualize progress</p>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Form */}
                    <div className="lg:col-span-1 border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-6 rounded-3xl shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-all duration-500 group-hover:bg-indigo-500/20"></div>

                        <div className="flex items-center space-x-3 mb-6 relative z-10">
                            <PlusCircle className="text-indigo-400 w-6 h-6" />
                            <h2 className="text-2xl font-bold text-slate-100">Add Log</h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Exercise</label>
                                <input
                                    type="text"
                                    name="exercise"
                                    placeholder="e.g. Bench Press"
                                    value={formData.exercise}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-slate-500"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Sets</label>
                                    <input
                                        type="number"
                                        name="sets"
                                        min="1"
                                        placeholder="3"
                                        value={formData.sets}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-slate-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Reps</label>
                                    <input
                                        type="number"
                                        name="reps"
                                        min="1"
                                        placeholder="10"
                                        value={formData.reps}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-slate-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Weight (kg/lbs)</label>
                                <input
                                    type="number"
                                    name="weight"
                                    step="0.5"
                                    placeholder="Optional"
                                    value={formData.weight}
                                    onChange={handleChange}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-slate-500"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full mt-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25 active:scale-95 flex items-center justify-center space-x-2"
                            >
                                <Dumbbell className="w-5 h-5" />
                                <span>Log Workout</span>
                            </button>
                        </form>
                    </div>

                    {/* Activity Chart */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-6 rounded-3xl shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl -ml-32 -mt-32 transition-all duration-500 group-hover:bg-purple-500/10"></div>

                            <h2 className="text-2xl font-bold mb-6 text-slate-100 flex items-center space-x-3 relative z-10">
                                <Activity className="text-purple-400 w-6 h-6" />
                                <span>Weekly Volume (Last 7 Days)</span>
                            </h2>

                            <div className="h-72 w-full relative z-10">
                                {loading ? (
                                    <div className="flex items-center justify-center h-full text-slate-500">Loading chart...</div>
                                ) : stats.length === 0 ? (
                                    <div className="flex items-center justify-center h-full text-slate-500">No activity in the last 7 days.</div>
                                ) : (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={stats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                            <XAxis dataKey="date" stroke="#64748b" tick={{ fill: '#64748b' }} tickLine={false} axisLine={false} />
                                            <YAxis stroke="#64748b" tick={{ fill: '#64748b' }} tickLine={false} axisLine={false} />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px' }}
                                                itemStyle={{ color: '#f8fafc' }}
                                            />
                                            <Bar dataKey="total_sets" stackId="a" fill="#6366f1" radius={[0, 0, 4, 4]} name="Sets" />
                                            <Bar dataKey="total_reps" stackId="a" fill="#a855f7" radius={[4, 4, 0, 0]} name="Reps" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                )}
                            </div>
                        </div>

                        {/* History List */}
                        <div className="border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-6 rounded-3xl shadow-2xl">
                            <h2 className="text-2xl font-bold mb-6 text-slate-100 flex items-center space-x-3">
                                <History className="text-emerald-400 w-6 h-6" />
                                <span>Recent Logs</span>
                            </h2>

                            {loading ? (
                                <div className="text-center py-6 text-slate-500">Loading logs...</div>
                            ) : logs.length === 0 ? (
                                <div className="text-center py-6 text-slate-500 bg-slate-800/30 rounded-2xl border border-slate-800/50 block border-dashed">No exercises logged yet. Star working out!</div>
                            ) : (
                                <div className="space-y-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                                    {logs.map(log => (
                                        <div key={log.id} className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-4 flex justify-between items-center hover:bg-slate-800 transition-colors">
                                            <div>
                                                <div className="font-bold text-lg text-indigo-100">{log.exercise}</div>
                                                <div className="text-sm text-slate-400 mt-1">{log.date}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-sm font-medium text-slate-300">
                                                    {log.sets} sets <span className="text-slate-600 px-1">&times;</span> {log.reps} reps
                                                </div>
                                                {log.weight && (
                                                    <div className="text-sm text-emerald-400 font-medium mt-0.5">{log.weight} kg</div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #334155;
          border-radius: 20px;
        }
      `}} />
        </div>
    );
}

export default App;
