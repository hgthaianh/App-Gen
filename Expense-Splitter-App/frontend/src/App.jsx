import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Groups from './components/Groups';
import GroupDetails from './components/GroupDetails';
import { Receipt } from 'lucide-react';

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
                <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg sticky top-0 z-10 transition-all">
                    <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
                        <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
                            <Receipt className="w-8 h-8 drop-shadow-md" />
                            <h1 className="text-2xl font-extrabold tracking-tight">FairShare</h1>
                        </Link>
                    </div>
                </header>

                <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in">
                    <Routes>
                        <Route path="/" element={<Groups />} />
                        <Route path="/groups/:id" element={<GroupDetails />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
