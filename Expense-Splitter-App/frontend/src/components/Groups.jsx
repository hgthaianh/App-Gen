import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, PlusCircle } from 'lucide-react';

const API_URL = 'http://localhost:8000';

function Groups() {
    const [groups, setGroups] = useState([]);
    const [newGroupName, setNewGroupName] = useState('');
    const [newGroupDesc, setNewGroupDesc] = useState('');
    const [isCreating, setIsCreating] = useState(false);

    useEffect(() => {
        fetchGroups();
    }, []);

    const fetchGroups = async () => {
        try {
            const res = await fetch(`${API_URL}/groups/`);
            const data = await res.json();
            setGroups(data);
        } catch (error) {
            console.error('Failed to fetch groups', error);
        }
    };

    const handleCreateGroup = async (e) => {
        e.preventDefault();
        if (!newGroupName.trim()) return;

        try {
            const res = await fetch(`${API_URL}/groups/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name: newGroupName, description: newGroupDesc }),
            });

            if (res.ok) {
                setNewGroupName('');
                setNewGroupDesc('');
                setIsCreating(false);
                fetchGroups();
            }
        } catch (error) {
            console.error('Failed to create group', error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center border-b pb-4">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <Users className="w-6 h-6 text-blue-600" /> My Groups
                </h2>
                <button
                    onClick={() => setIsCreating(!isCreating)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-full shadow transition-colors flex items-center gap-2"
                >
                    <PlusCircle className="w-5 h-5" />
                    {isCreating ? 'Cancel' : 'New Group'}
                </button>
            </div>

            {isCreating && (
                <form onSubmit={handleCreateGroup} className="bg-white p-6 rounded-xl shadow-md space-y-4 border border-blue-100 animate-slide-in">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Group Name</label>
                        <input
                            type="text"
                            required
                            value={newGroupName}
                            onChange={(e) => setNewGroupName(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none"
                            placeholder="e.g. Ski Trip 2024"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
                        <input
                            type="text"
                            value={newGroupDesc}
                            onChange={(e) => setNewGroupDesc(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none"
                            placeholder="A brief description..."
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors"
                    >
                        Create Group
                    </button>
                </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groups.map((group) => (
                    <Link
                        to={`/groups/${group.id}`}
                        key={group.id}
                        className="group block bg-white p-6 rounded-xl shadow border border-gray-100 hover:shadow-xl hover:border-blue-200 transition-all transform hover:-translate-y-1"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                                {group.name}
                            </h3>
                        </div>
                        <p className="text-gray-500 text-sm line-clamp-2">
                            {group.description || 'No description provided.'}
                        </p>
                    </Link>
                ))}
                {groups.length === 0 && !isCreating && (
                    <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-xl shadow border border-dashed border-gray-300">
                        <Users className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                        <p className="text-lg">No groups yet.</p>
                        <p className="text-sm">Create one to get started sharing expenses!</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Groups;
