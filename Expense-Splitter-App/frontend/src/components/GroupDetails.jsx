import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, UserPlus, CreditCard, DollarSign } from 'lucide-react';

const API_URL = 'http://localhost:8000';

function GroupDetails() {
    const { id } = useParams();
    const [group, setGroup] = useState(null);
    const [expenses, setExpenses] = useState([]);
    const [settlements, setSettlements] = useState([]);
    const [users, setUsers] = useState([]);

    const [isAddingExpense, setIsAddingExpense] = useState(false);
    const [desc, setDesc] = useState('');
    const [amount, setAmount] = useState('');
    const [payerId, setPayerId] = useState('');

    const [isCreatingUser, setIsCreatingUser] = useState(false);
    const [newUserName, setNewUserName] = useState('');
    const [newUserEmail, setNewUserEmail] = useState('');

    useEffect(() => {
        fetchGroupData();
        fetchUsers();
    }, [id]);

    const fetchUsers = async () => {
        try {
            const res = await fetch(`${API_URL}/users/`);
            const data = await res.json();
            setUsers(data);
        } catch (e) {
            console.error(e);
        }
    };

    const fetchGroupData = async () => {
        try {
            const [groupRes, expRes, setRes] = await Promise.all([
                fetch(`${API_URL}/groups/${id}`),
                fetch(`${API_URL}/groups/${id}/expenses`),
                fetch(`${API_URL}/groups/${id}/settlements`)
            ]);
            setGroup(await groupRes.json());
            setExpenses(await expRes.json());
            setSettlements(await setRes.json());
        } catch (e) {
            console.error(e);
        }
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        if (!newUserName.trim() || !newUserEmail.trim()) return;
        try {
            const res = await fetch(`${API_URL}/users/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: newUserName, email: newUserEmail })
            });
            if (res.ok) {
                setNewUserName('');
                setNewUserEmail('');
                setIsCreatingUser(false);
                fetchUsers();
            } else {
                alert("Error creating user (maybe email exists)");
            }
        } catch (e) {
            console.error(e);
        }
    };

    const handleAddExpense = async (e) => {
        e.preventDefault();
        if (!desc || !amount || !payerId) return;

        // Split equally among all existing users for simplicity
        if (users.length === 0) {
            alert("Please create at least one user first!");
            return;
        }
        const totalAmount = parseFloat(amount);
        const splitAmount = Math.round((totalAmount / users.length) * 100) / 100;

        // Adjust last person's amount to avoid rounding issues
        let currentSum = 0;
        const participants = users.map((u, i) => {
            let owed = splitAmount;
            if (i === users.length - 1) {
                owed = Math.round((totalAmount - currentSum) * 100) / 100;
            }
            currentSum += owed;
            return { user_id: u.id, amount_owed: owed };
        });

        try {
            const res = await fetch(`${API_URL}/expenses/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    description: desc,
                    amount: totalAmount,
                    group_id: parseInt(id),
                    payer_id: parseInt(payerId),
                    participants
                })
            });

            if (res.ok) {
                setDesc('');
                setAmount('');
                setPayerId('');
                setIsAddingExpense(false);
                fetchGroupData();
            } else {
                const errorData = await res.json();
                alert(`Error: ${errorData.detail}`);
            }
        } catch (e) {
            console.error(e);
        }
    };

    if (!group) return <div className="text-center py-12 text-gray-500">Loading...</div>;

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center gap-4">
                    <Link to="/" className="text-gray-400 hover:text-blue-600 transition-colors">
                        <ArrowLeft className="w-6 h-6" />
                    </Link>
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">{group.name}</h2>
                        {group.description && <p className="text-gray-500 mt-1">{group.description}</p>}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold flex items-center gap-2"><CreditCard className="w-5 h-5 text-blue-500" /> Expenses</h3>
                            <button
                                onClick={() => setIsAddingExpense(!isAddingExpense)}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg shadow-sm transition-colors text-sm"
                            >
                                {isAddingExpense ? 'Cancel' : 'Add Expense'}
                            </button>
                        </div>

                        {isAddingExpense && (
                            <form onSubmit={handleAddExpense} className="mb-8 bg-blue-50 p-6 rounded-xl border border-blue-100">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                        <input type="text" required value={desc} onChange={e => setDesc(e.target.value)} className="w-full border-gray-300 rounded-lg shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="Dinner, Taxi, etc." />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($)</label>
                                        <input type="number" step="0.01" required value={amount} onChange={e => setAmount(e.target.value)} className="w-full border-gray-300 rounded-lg shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="0.00" />
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Paid By</label>
                                    <select required value={payerId} onChange={e => setPayerId(e.target.value)} className="w-full border-gray-300 rounded-lg shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white">
                                        <option value="">Select a user...</option>
                                        {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                                    </select>
                                </div>
                                <p className="text-xs text-gray-500 mb-4">Expense will be split equally among all registered users.</p>
                                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors shadow-sm">
                                    Save Expense
                                </button>
                            </form>
                        )}

                        {expenses.length === 0 ? (
                            <p className="text-gray-500 text-center py-6">No expenses here yet.</p>
                        ) : (
                            <ul className="divide-y divide-gray-100">
                                {expenses.map(exp => {
                                    const payer = users.find(u => u.id === exp.payer_id);
                                    return (
                                        <li key={exp.id} className="py-4 flex justify-between items-center group">
                                            <div>
                                                <p className="font-semibold text-gray-900 text-lg group-hover:text-blue-600 transition-colors">{exp.description}</p>
                                                <p className="text-sm text-gray-500 mt-1">Paid by {payer ? payer.name : 'Unknown'}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className="font-bold text-gray-900 text-lg">${exp.amount.toFixed(2)}</span>
                                                <p className="text-xs text-gray-400 mt-1">{new Date(exp.date).toLocaleDateString()}</p>
                                            </div>
                                        </li>
                                    )
                                })}
                            </ul>
                        )}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl shadow-sm border border-green-100">
                        <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
                            <DollarSign className="w-5 h-5" /> Settlements
                        </h3>
                        {settlements.length === 0 ? (
                            <p className="text-green-600/70 text-sm">Everyone is settled up!</p>
                        ) : (
                            <ul className="divide-y divide-green-200/50 space-y-3">
                                {settlements.map((s, idx) => (
                                    <li key={idx} className="pt-3 first:pt-0 pb-1 flex justify-between items-center text-sm">
                                        <span className="font-medium text-gray-800">
                                            <span className="font-bold text-red-600">{s.from_user_name}</span> owes <span className="font-bold text-green-700">{s.to_user_name}</span>
                                        </span>
                                        <span className="font-bold bg-white px-2 py-1 rounded-md shadow-sm border border-green-100 text-gray-800">${s.amount.toFixed(2)}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold flex items-center gap-2"><UserPlus className="w-4 h-4 text-gray-500" /> Users</h3>
                            <button
                                onClick={() => setIsCreatingUser(!isCreatingUser)}
                                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                            >
                                {isCreatingUser ? 'Cancel' : 'Add User'}
                            </button>
                        </div>

                        {isCreatingUser && (
                            <form onSubmit={handleCreateUser} className="mb-4 space-y-3 bg-gray-50 p-4 rounded-lg border border-gray-100">
                                <input type="text" required value={newUserName} onChange={e => setNewUserName(e.target.value)} placeholder="Name" className="w-full text-sm border-gray-300 rounded-md p-2 outline-none focus:ring-1 focus:ring-blue-500" />
                                <input type="email" required value={newUserEmail} onChange={e => setNewUserEmail(e.target.value)} placeholder="Email" className="w-full text-sm border-gray-300 rounded-md p-2 outline-none focus:ring-1 focus:ring-blue-500" />
                                <button type="submit" className="w-full bg-blue-600 text-white text-sm font-medium py-2 rounded-md hover:bg-blue-700 transition">Save User</button>
                            </form>
                        )}

                        <ul className="space-y-2">
                            {users.map(u => (
                                <li key={u.id} className="text-sm text-gray-700 bg-gray-50 px-3 py-2 rounded-md border border-gray-100 flex justify-between items-center">
                                    <span className="font-medium">{u.name}</span>
                                    <span className="text-gray-400 text-xs truncate max-w-[100px]" title={u.email}>{u.email}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GroupDetails;
