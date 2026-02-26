import React, { useState, useEffect } from "react";
import { Users, Phone, Mail, Calendar, Plus } from "lucide-react";

export default function App() {
    const [contacts, setContacts] = useState([]);

    useEffect(() => {
        fetch("http://localhost:4000/contacts")
            .then((res) => res.json())
            .then((data) => setContacts(data))
            .catch((err) => console.log("Failed to load contacts", err));
    }, []);

    return (
        <div className="min-h-screen p-8 max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                    <Users className="text-blue-600" size={32} />
                    Personal CRM
                </h1>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                    <Plus size={20} /> Add Contact
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {contacts.map((contact) => (
                    <div key={contact.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">{contact.name}</h3>

                        <div className="space-y-3 text-gray-600 flex flex-col">
                            <span className="flex items-center gap-3">
                                <Mail size={18} className="text-gray-400" /> {contact.email}
                            </span>
                            <span className="flex items-center gap-3">
                                <Phone size={18} className="text-gray-400" /> {contact.phone || 'N/A'}
                            </span>
                            <span className="flex items-start gap-3 mt-2 pt-3 border-t border-gray-50 text-sm">
                                <Calendar size={18} className="text-gray-400 shrink-0" />
                                <span className="line-clamp-2">{contact.notes || 'No recent notes'}</span>
                            </span>
                        </div>
                    </div>
                ))}
                {contacts.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
                        No contacts found. Add some interactions to get started!
                    </div>
                )}
            </div>
        </div>
    );
}
