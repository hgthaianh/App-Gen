const express = require('express');
const router = express.Router();
const Card = require('../models/Card');

/**
 * SM-2 Spaced Repetition Algorithm
 *
 * quality: 0-5 rating (0-2 = fail, 3 = hard, 4 = good, 5 = easy)
 * Updates easeFactor, interval, and repetitions on the card.
 */
function applySpacedRepetition(card, quality) {
    if (quality < 0 || quality > 5) {
        throw new Error('Quality must be between 0 and 5');
    }

    if (quality >= 3) {
        /* Successful recall */
        if (card.repetitions === 0) {
            card.interval = 1;
        } else if (card.repetitions === 1) {
            card.interval = 6;
        } else {
            card.interval = Math.round(card.interval * card.easeFactor);
        }
        card.repetitions += 1;
    } else {
        /* Failed recall — reset */
        card.repetitions = 0;
        card.interval = 1;
    }

    /* Update ease factor using SM-2 formula */
    card.easeFactor = Math.max(
        1.3,
        card.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    );

    /* Schedule next review */
    const now = new Date();
    card.nextReviewDate = new Date(
        now.getTime() + card.interval * 24 * 60 * 60 * 1000
    );

    return card;
}

/* GET /api/cards/deck/:deckId — List all cards in a deck */
router.get('/deck/:deckId', async (req, res) => {
    try {
        const cards = await Card.find({ deckId: req.params.deckId }).sort({
            createdAt: -1,
        });
        res.json(cards);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* GET /api/cards/deck/:deckId/review — Get cards due for review */
router.get('/deck/:deckId/review', async (req, res) => {
    try {
        const cards = await Card.find({
            deckId: req.params.deckId,
            nextReviewDate: { $lte: new Date() },
        }).sort({ nextReviewDate: 1 });
        res.json(cards);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* POST /api/cards — Create a new card */
router.post('/', async (req, res) => {
    try {
        const card = await Card.create({
            deckId: req.body.deckId,
            front: req.body.front,
            back: req.body.back,
        });
        res.status(201).json(card);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

/* PUT /api/cards/:id — Update a card */
router.put('/:id', async (req, res) => {
    try {
        const card = await Card.findByIdAndUpdate(
            req.params.id,
            { front: req.body.front, back: req.body.back },
            { new: true, runValidators: true }
        );
        if (!card) return res.status(404).json({ error: 'Card not found' });
        res.json(card);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

/* DELETE /api/cards/:id — Delete a card */
router.delete('/:id', async (req, res) => {
    try {
        const card = await Card.findByIdAndDelete(req.params.id);
        if (!card) return res.status(404).json({ error: 'Card not found' });
        res.json({ message: 'Card deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* POST /api/cards/:id/review — Submit review result and apply SM-2 */
router.post('/:id/review', async (req, res) => {
    try {
        const card = await Card.findById(req.params.id);
        if (!card) return res.status(404).json({ error: 'Card not found' });

        const { quality } = req.body;
        if (quality === undefined || quality < 0 || quality > 5) {
            return res.status(400).json({ error: 'Quality must be between 0 and 5' });
        }

        applySpacedRepetition(card, quality);
        await card.save();

        res.json(card);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
