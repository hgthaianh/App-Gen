const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const Metadata = require('./Metadata');

const app = express();
app.use(cors());
app.use(express.json());

// Set up Multer for video uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = 'uploads/videos';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/video-portal', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log('MongoDB Connected'))
    .catch(err => console.log('MongoDB connection error', err));

// Endpoint to upload video and metadata
app.post('/api/upload', upload.single('video'), async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!req.file) {
            return res.status(400).json({ error: 'Video file is required' });
        }
        const videoUrl = req.file.filename;

        const newMetadata = new Metadata({
            title,
            description,
            videoUrl
        });

        await newMetadata.save();
        res.status(201).json(newMetadata);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Endpoint to get all metadata
app.get('/api/videos', async (req, res) => {
    try {
        const videos = await Metadata.find();
        res.json(videos);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Endpoint to stream a video file
app.get('/api/stream/:filename', (req, res) => {
    const filePath = path.join(__dirname, 'uploads/videos', req.params.filename);
    const stat = fs.statSync(filePath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

        if (start >= fileSize) {
            res.status(416).send('Requested range not satisfiable\n' + start + ' >= ' + fileSize);
            return;
        }

        const chunksize = (end - start) + 1;
        const file = fs.createReadStream(filePath, { start, end });
        const head = {
            'Content-Range': `bytes ${start}-${end}/${fileSize}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': chunksize,
            'Content-Type': 'video/mp4',
        };

        res.writeHead(206, head);
        file.pipe(res);
    } else {
        const head = {
            'Content-Length': fileSize,
            'Content-Type': 'video/mp4',
        };
        res.writeHead(200, head);
        fs.createReadStream(filePath).pipe(res);
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
