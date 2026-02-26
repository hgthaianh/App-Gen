import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../api';
import FlashCard from '../components/FlashCard';

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
};

const QUALITY_MAP = [
    { label: 'Again', quality: 1, className: 'again', desc: '< 1 min' },
    { label: 'Hard', quality: 2, className: 'hard', desc: '~1 day' },
    { label: 'Good', quality: 4, className: 'good', desc: 'Few days' },
    { label: 'Easy', quality: 5, className: 'easy', desc: '~1 week' },
];

export default function Review() {
    const { id } = useParams();
    const [cards, setCards] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [loading, setLoading] = useState(true);
    const [completed, setCompleted] = useState(false);
    const [reviewedCount, setReviewedCount] = useState(0);

    useEffect(() => {
        fetchReviewCards();
    }, [id]);

    const fetchReviewCards = async () => {
        try {
            const { data } = await api.get(`/cards/deck/${id}/review`);
            setCards(data);
            if (data.length === 0) setCompleted(true);
        } catch (err) {
            console.error('Failed to fetch review cards:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleFlip = useCallback(() => {
        setIsFlipped((prev) => !prev);
    }, []);

    const handleRate = async (quality) => {
        const card = cards[currentIndex];
        try {
            await api.post(`/cards/${card._id}/review`, { quality });
            setReviewedCount((prev) => prev + 1);

            if (currentIndex + 1 < cards.length) {
                setIsFlipped(false);
                setTimeout(() => setCurrentIndex((prev) => prev + 1), 300);
            } else {
                setCompleted(true);
            }
        } catch (err) {
            console.error('Failed to submit review:', err);
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner" />
                Loading review session…
            </div>
        );
    }

    if (completed) {
        return (
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <div className="summary-card">
                    <div className="icon">🎉</div>
                    <h2>Review Complete!</h2>
                    <p>
                        You reviewed <strong>{reviewedCount || cards.length}</strong> card
                        {(reviewedCount || cards.length) !== 1 ? 's' : ''} in this session.
                    </p>
                    <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                        <Link to={`/decks/${id}`} className="btn btn-secondary">
                            ← Back to Deck
                        </Link>
                        <Link to="/" className="btn btn-primary">
                            All Decks
                        </Link>
                    </div>
                </div>
            </motion.div>
        );
    }

    const card = cards[currentIndex];
    const progress = ((currentIndex) / cards.length) * 100;

    return (
        <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <Link to={`/decks/${id}`} className="back-link">
                ← Back to Deck
            </Link>

            <div className="page-header">
                <div>
                    <h1>📖 Review Session</h1>
                    <p className="page-subtitle">Tap or click the card to reveal the answer</p>
                </div>
            </div>

            {/* Progress */}
            <div className="progress-container">
                <div className="progress-info">
                    <span>Card {currentIndex + 1} of {cards.length}</span>
                    <span>{Math.round(progress)}% complete</span>
                </div>
                <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
            </div>

            {/* Flashcard */}
            <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
            >
                <FlashCard front={card.front} back={card.back} isFlipped={isFlipped} onFlip={handleFlip} />
            </motion.div>

            {/* Rating Buttons (only visible after flip) */}
            {isFlipped && (
                <motion.div
                    className="review-controls"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {QUALITY_MAP.map(({ label, quality, className, desc }) => (
                        <button
                            key={quality}
                            className={`review-btn ${className}`}
                            onClick={() => handleRate(quality)}
                            id={`rate-${className}`}
                        >
                            {label}
                            <br />
                            <small style={{ opacity: 0.7, fontSize: '0.72rem' }}>{desc}</small>
                        </button>
                    ))}
                </motion.div>
            )}
        </motion.div>
    );
}
