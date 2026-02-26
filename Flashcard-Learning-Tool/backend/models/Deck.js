const mongoose = require('mongoose');

const deckSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Deck name is required'],
            trim: true,
            maxlength: [100, 'Deck name cannot exceed 100 characters'],
        },
        description: {
            type: String,
            trim: true,
            maxlength: [500, 'Description cannot exceed 500 characters'],
            default: '',
        },
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

deckSchema.virtual('cards', {
    ref: 'Card',
    localField: '_id',
    foreignField: 'deckId',
    count: true,
});

module.exports = mongoose.model('Deck', deckSchema);
