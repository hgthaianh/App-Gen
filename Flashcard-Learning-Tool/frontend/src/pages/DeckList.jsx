import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api';

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
};

const cardVariants = {
    initial: { opacity: 0, y: 30, scale: 0.95 },
    animate: (i) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { delay: i * 0.08, duration: 0.4, ease: 'easeOut' },
    }),
};

export default function DeckList() {
    const [decks, setDecks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ name: '', description: '' });

    useEffect(() => {
        fetchDecks();
    }, []);

    const fetchDecks = async () => {
        try {
            const { data } = await api.get('/decks');
            setDecks(data);
        } catch (err) {
            console.error('Failed to fetch decks:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/decks', form);
            setForm({ name: '', description: '' });
            setShowModal(false);
            fetchDecks();
        } catch (err) {
            console.error('Failed to create deck:', err);
        }
    };

    const handleDelete = async (e, id) => {
        e.preventDefault();
        e.stopPropagation();
        if (!confirm('Delete this deck and all its cards?')) return;
        try {
            await api.delete(`/decks/${id}`);
            fetchDecks();
        } catch (err) {
            console.error('Failed to delete deck:', err);
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner" />
                Loading decks…
            </div>
        );
    }

    return (
        <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <div className="page-header">
                <div>
                    <h1>📚 Your Decks</h1>
                    <p className="page-subtitle">
                        {decks.length} deck{decks.length !== 1 ? 's' : ''} — Create flashcards and learn with spaced repetition
                    </p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)} id="create-deck-btn">
                    ＋ New Deck
                </button>
            </div>

            {decks.length === 0 ? (
                <div className="empty-state">
                    <div className="icon">🎴</div>
                    <h3>No decks yet</h3>
                    <p>Create your first deck to start learning with flashcards and spaced repetition.</p>
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                        ＋ Create Deck
                    </button>
                </div>
            ) : (
                <div className="deck-grid">
                    {decks.map((deck, i) => (
                        <motion.div key={deck._id} custom={i} variants={cardVariants} initial="initial" animate="animate">
                            <Link to={`/decks/${deck._id}`} style={{ display: 'block' }}>
                                <div className="deck-card" id={`deck-${deck._id}`}>
                                    <h3>{deck.name}</h3>
                                    <p>{deck.description || 'No description'}</p>
                                    <div className="deck-card-footer">
                                        <span className="deck-card-stat">
                                            🃏 {deck.cards ?? 0} card{(deck.cards ?? 0) !== 1 ? 's' : ''}
                                        </span>
                                        <div className="deck-card-actions">
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={(e) => handleDelete(e, deck._id)}
                                                id={`delete-deck-${deck._id}`}
                                            >
                                                🗑
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Create Deck Modal */}
            <AnimatePresence>
                {showModal && (
                    <motion.div
                        className="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowModal(false)}
                    >
                        <motion.div
                            className="modal"
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <h2>Create New Deck</h2>
                            <form onSubmit={handleCreate}>
                                <div className="form-group">
                                    <label htmlFor="deck-name">Deck Name</label>
                                    <input
                                        id="deck-name"
                                        type="text"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        placeholder="e.g. Spanish Vocabulary"
                                        required
                                        autoFocus
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="deck-desc">Description (optional)</label>
                                    <textarea
                                        id="deck-desc"
                                        value={form.description}
                                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                                        placeholder="What will you learn?"
                                    />
                                </div>
                                <div className="form-actions">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary" id="submit-create-deck">
                                        Create Deck
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
