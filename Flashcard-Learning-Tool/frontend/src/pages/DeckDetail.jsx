import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api';

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
};

export default function DeckDetail() {
    const { id } = useParams();
    const [deck, setDeck] = useState(null);
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingCard, setEditingCard] = useState(null);
    const [form, setForm] = useState({ front: '', back: '' });
    const [dueCount, setDueCount] = useState(0);

    useEffect(() => {
        fetchData();
    }, [id]);

    const fetchData = async () => {
        try {
            const [deckRes, cardsRes, reviewRes] = await Promise.all([
                api.get(`/decks/${id}`),
                api.get(`/cards/deck/${id}`),
                api.get(`/cards/deck/${id}/review`),
            ]);
            setDeck(deckRes.data);
            setCards(cardsRes.data);
            setDueCount(reviewRes.data.length);
        } catch (err) {
            console.error('Failed to fetch deck data:', err);
        } finally {
            setLoading(false);
        }
    };

    const openCreate = () => {
        setEditingCard(null);
        setForm({ front: '', back: '' });
        setShowModal(true);
    };

    const openEdit = (card) => {
        setEditingCard(card);
        setForm({ front: card.front, back: card.back });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingCard) {
                await api.put(`/cards/${editingCard._id}`, form);
            } else {
                await api.post('/cards', { ...form, deckId: id });
            }
            setShowModal(false);
            setForm({ front: '', back: '' });
            setEditingCard(null);
            fetchData();
        } catch (err) {
            console.error('Failed to save card:', err);
        }
    };

    const handleDeleteCard = async (cardId) => {
        if (!confirm('Delete this card?')) return;
        try {
            await api.delete(`/cards/${cardId}`);
            fetchData();
        } catch (err) {
            console.error('Failed to delete card:', err);
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner" />
                Loading deck…
            </div>
        );
    }

    if (!deck) {
        return (
            <div className="empty-state">
                <div className="icon">❌</div>
                <h3>Deck not found</h3>
                <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>
                    ← Back to Decks
                </Link>
            </div>
        );
    }

    return (
        <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <Link to="/" className="back-link">
                ← Back to Decks
            </Link>

            <div className="page-header">
                <div>
                    <h1>{deck.name}</h1>
                    {deck.description && <p className="page-subtitle">{deck.description}</p>}
                    <p className="page-subtitle" style={{ marginTop: 4 }}>
                        {cards.length} card{cards.length !== 1 ? 's' : ''} · {dueCount} due for review
                    </p>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                    {dueCount > 0 && (
                        <Link to={`/decks/${id}/review`} className="btn btn-success" id="start-review-btn">
                            ▶ Start Review ({dueCount})
                        </Link>
                    )}
                    <button className="btn btn-primary" onClick={openCreate} id="add-card-btn">
                        ＋ Add Card
                    </button>
                </div>
            </div>

            {cards.length === 0 ? (
                <div className="empty-state">
                    <div className="icon">📝</div>
                    <h3>No cards yet</h3>
                    <p>Add flashcards to start studying this deck.</p>
                    <button className="btn btn-primary" onClick={openCreate}>
                        ＋ Add First Card
                    </button>
                </div>
            ) : (
                <div className="card-list">
                    {cards.map((card) => (
                        <motion.div
                            key={card._id}
                            className="card-item"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="card-item-content">
                                <div className="card-item-side">
                                    <div className="label">Front</div>
                                    <div className="text">{card.front}</div>
                                </div>
                                <div className="card-item-side">
                                    <div className="label">Back</div>
                                    <div className="text">{card.back}</div>
                                </div>
                            </div>
                            <div className="card-item-actions">
                                <button className="btn btn-secondary btn-sm" onClick={() => openEdit(card)}>
                                    ✏️
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDeleteCard(card._id)}>
                                    🗑
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Add / Edit Card Modal */}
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
                            <h2>{editingCard ? 'Edit Card' : 'Add New Card'}</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="card-front">Front (Question)</label>
                                    <textarea
                                        id="card-front"
                                        value={form.front}
                                        onChange={(e) => setForm({ ...form, front: e.target.value })}
                                        placeholder="Enter the question or term"
                                        required
                                        autoFocus
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="card-back">Back (Answer)</label>
                                    <textarea
                                        id="card-back"
                                        value={form.back}
                                        onChange={(e) => setForm({ ...form, back: e.target.value })}
                                        placeholder="Enter the answer or definition"
                                        required
                                    />
                                </div>
                                <div className="form-actions">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary" id="submit-card">
                                        {editingCard ? 'Save Changes' : 'Add Card'}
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
