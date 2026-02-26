const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());

app.get('/contacts', async (req, res) => {
    const contacts = await prisma.contact.findMany();
    res.json(contacts);
});

app.post('/contacts', async (req, res) => {
    const { name, email, phone, notes } = req.body;
    const contact = await prisma.contact.create({
        data: { name, email, phone, notes },
    });
    res.json(contact);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`CRM Server running on port ${PORT}`);
});
