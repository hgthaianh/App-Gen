const express = require('express');
const router = express.Router();
const Deck = require('../models/Deck');
const Card = require('../models/Card');

/* GET /api/decks — List all decks */
router.get('/', async (req, res) => {
    try {
        const decks = await Deck.find().populate('cards').sort({ createdAt: -1 });
        res.json(decks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* POST /api/decks — Create a new deck */
router.post('/', async (req, res) => {
    try {
        const deck = await Deck.create({
            name: req.body.name,
            description: req.body.description,
        });
        res.status(201).json(deck);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

/* GET /api/decks/:id — Get a single deck */
router.get('/:id', async (req, res) => {
    try {
        const deck = await Deck.findById(req.params.id).populate('cards');
        if (!deck) return res.status(404).json({ error: 'Deck not found' });
        res.json(deck);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* PUT /api/decks/:id — Update a deck */
router.put('/:id', async (req, res) => {
    try {
        const deck = await Deck.findByIdAndUpdate(
            req.params.id,
            { name: req.body.name, description: req.body.description },
            { new: true, runValidators: true }
        );
        if (!deck) return res.status(404).json({ error: 'Deck not found' });
        res.json(deck);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

/* DELETE /api/decks/:id — Delete a deck and all its cards */
router.delete('/:id', async (req, res) => {
    try {
        const deck = await Deck.findByIdAndDelete(req.params.id);
        if (!deck) return res.status(404).json({ error: 'Deck not found' });
        await Card.deleteMany({ deckId: req.params.id });
        res.json({ message: 'Deck deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
