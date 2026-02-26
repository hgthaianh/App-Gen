const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

let assets = [];

app.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) return res.status(400).send('No file uploaded.');

    const asset = {
        id: Date.now().toString(),
        filename: req.file.filename,
        originalName: req.file.originalname,
        category: req.body.category || 'Uncategorized',
        size: req.file.size,
        mimetype: req.file.mimetype,
        path: `/uploads/${req.file.filename}`
    };

    assets.push(asset);
    res.json(asset);
});

app.get('/assets', (req, res) => {
    const { search = '' } = req.query;
    const filteredAssets = assets.filter(asset =>
        asset.originalName.toLowerCase().includes(search.toLowerCase()) ||
        asset.category.toLowerCase().includes(search.toLowerCase())
    );
    res.json(filteredAssets);
});

app.use('/uploads', express.static(uploadDir));

app.listen(5000, () => console.log('Server running on port 5000'));
