import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import { Upload, Film, Play, ListVideo } from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

const VideoPlayer = ({ videoUrl }) => {
    const videoRef = useRef(null);
    const playerRef = useRef(null);

    useEffect(() => {
        if (!playerRef.current && videoRef.current) {
            playerRef.current = videojs(videoRef.current, {
                controls: true,
                fluid: true,
                sources: [{
                    src: `${API_BASE}/stream/${videoUrl}`,
                    type: 'video/mp4'
                }]
            });
        } else if (playerRef.current) {
            playerRef.current.src({
                src: `${API_BASE}/stream/${videoUrl}`,
                type: 'video/mp4'
            });
            playerRef.current.play();
        }
    }, [videoUrl]);

    useEffect(() => {
        return () => {
            if (playerRef.current) {
                playerRef.current.dispose();
                playerRef.current = null;
            }
        };
    }, []);

    return (
        <div className="video-player-container">
            <div data-vjs-player>
                <video ref={videoRef} className="video-js vjs-big-play-centered vjs-theme-city" />
            </div>
        </div>
    );
};

function App() {
    const [videos, setVideos] = useState([]);
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchVideos();
    }, []);

    const fetchVideos = async () => {
        try {
            const res = await axios.get(`${API_BASE}/videos`);
            setVideos(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('video', file);

        try {
            await axios.post(`${API_BASE}/upload`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setTitle('');
            setDescription('');
            setFile(null);
            fetchVideos();
        } catch (err) {
            console.error(err);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <div className="logo">
                    <Film size={32} />
                    <h1>StreamHub</h1>
                </div>
            </header>

            <main className="main-content">
                <div className="top-section">
                    {selectedVideo ? (
                        <div className="player-section card">
                            <h2 className="section-title"><Play className="icon" /> Now Playing: {selectedVideo.title}</h2>
                            <VideoPlayer videoUrl={selectedVideo.videoUrl} />
                            <div className="video-info">
                                <p className="description">{selectedVideo.description}</p>
                                <button className="btn btn-secondary" onClick={() => setSelectedVideo(null)}>Close Player</button>
                            </div>
                        </div>
                    ) : (
                        <div className="upload-section card">
                            <h2 className="section-title"><Upload className="icon" /> Upload New Video</h2>
                            <form onSubmit={handleUpload} className="upload-form">
                                <div className="form-group">
                                    <label>Title</label>
                                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} required placeholder="Enter video title" />
                                </div>
                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea value={description} onChange={e => setDescription(e.target.value)} required placeholder="Enter video description"></textarea>
                                </div>
                                <div className="form-group">
                                    <label>Video File (MP4)</label>
                                    <input type="file" accept="video/mp4" onChange={e => setFile(e.target.files[0])} required />
                                </div>
                                <button type="submit" disabled={uploading || !file} className="btn btn-primary">
                                    {uploading ? 'Uploading...' : 'Upload Video'}
                                </button>
                            </form>
                        </div>
                    )}
                </div>

                <div className="video-list-section card">
                    <h2 className="section-title"><ListVideo className="icon" /> Available Videos</h2>
                    {videos.length === 0 ? (
                        <p className="empty-state">No videos available. Be the first to upload!</p>
                    ) : (
                        <div className="video-grid">
                            {videos.map(video => (
                                <div key={video._id} className="video-card" onClick={() => setSelectedVideo(video)}>
                                    <div className="video-thumbnail">
                                        <Play size={48} className="play-icon" />
                                    </div>
                                    <div className="video-card-info">
                                        <h3>{video.title}</h3>
                                        <p>{video.description.length > 50 ? video.description.substring(0, 50) + '...' : video.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default App;
