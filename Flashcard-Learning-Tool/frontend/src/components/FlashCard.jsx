import { motion } from 'framer-motion';

const FlashCard = ({ front, back, isFlipped, onFlip }) => {
    return (
        <div className="flashcard-scene" onClick={onFlip}>
            <motion.div
                className="flashcard"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Front Face */}
                <div className="flashcard-face flashcard-front">
                    <span className="flashcard-label">Question</span>
                    <p>{front}</p>
                    <span className="flashcard-hint">Click to reveal answer</span>
                </div>

                {/* Back Face */}
                <div className="flashcard-face flashcard-back">
                    <span className="flashcard-label">Answer</span>
                    <p>{back}</p>
                    <span className="flashcard-hint">Rate your recall below</span>
                </div>
            </motion.div>
        </div>
    );
};

export default FlashCard;
