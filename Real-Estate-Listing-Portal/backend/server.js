const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());

app.get('/properties', async (req, res) => {
    const { minPrice, maxPrice, bedrooms } = req.query;

    const filters = {};
    if (minPrice || maxPrice) {
        filters.price = {};
        if (minPrice) filters.price.gte = parseFloat(minPrice);
        if (maxPrice) filters.price.lte = parseFloat(maxPrice);
    }
    if (bedrooms) {
        filters.bedrooms = parseInt(bedrooms);
    }

    const properties = await prisma.property.findMany({
        where: filters,
    });
    res.json(properties);
});

app.post('/properties', async (req, res) => {
    const data = req.body;
    const property = await prisma.property.create({ data });
    res.json(property);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Real Estate API running on port ${PORT}`);
});
