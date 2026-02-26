import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import DeckList from './pages/DeckList';
import DeckDetail from './pages/DeckDetail';
import Review from './pages/Review';

export default function App() {
    return (
        <BrowserRouter>
            <nav className="navbar">
                <div className="navbar-inner">
                    <Link to="/" className="navbar-brand">
                        <span className="icon">🃏</span>
                        <span>FlashLearn</span>
                    </Link>
                </div>
            </nav>

            <main className="app-container">
                <AnimatePresence mode="wait">
                    <Routes>
                        <Route path="/" element={<DeckList />} />
                        <Route path="/decks/:id" element={<DeckDetail />} />
                        <Route path="/decks/:id/review" element={<Review />} />
                    </Routes>
                </AnimatePresence>
            </main>
        </BrowserRouter>
    );
}
