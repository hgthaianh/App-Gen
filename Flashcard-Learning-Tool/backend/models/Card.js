const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema(
    {
        deckId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Deck',
            required: [true, 'Deck ID is required'],
            index: true,
        },
        front: {
            type: String,
            required: [true, 'Front side content is required'],
            trim: true,
        },
        back: {
            type: String,
            required: [true, 'Back side content is required'],
            trim: true,
        },
        /* SM-2 Spaced Repetition Fields */
        easeFactor: {
            type: Number,
            default: 2.5,
            min: 1.3,
        },
        interval: {
            type: Number,
            default: 0,
        },
        repetitions: {
            type: Number,
            default: 0,
        },
        nextReviewDate: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Card', cardSchema);
