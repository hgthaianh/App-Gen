import React, { useCallback, useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';

export default function App() {
    const [assets, setAssets] = useState([]);
    const [search, setSearch] = useState('');

    const fetchAssets = useCallback(() => {
        fetch(`http://localhost:5000/assets?search=${search}`)
            .then(res => res.json())
            .then(data => setAssets(data));
    }, [search]);

    useEffect(() => {
        fetchAssets();
    }, [fetchAssets]);

    const onDrop = useCallback(acceptedFiles => {
        const formData = new FormData();
        formData.append('file', acceptedFiles[0]);
        formData.append('category', 'Uploaded');

        fetch('http://localhost:5000/upload', {
            method: 'POST',
            body: formData,
        })
            .then(res => res.json())
            .then(() => fetchAssets());
    }, [fetchAssets]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

    return (
        <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
            <h1>Digital Asset Manager</h1>

            <div
                {...getRootProps()}
                style={{
                    border: '2px dashed #007bff',
                    padding: '2rem',
                    textAlign: 'center',
                    background: isDragActive ? '#e9ecef' : '#f8f9fa',
                    cursor: 'pointer',
                    borderRadius: '8px'
                }}
            >
                <input {...getInputProps()} />
                {isDragActive ? <p>Drop the files here ...</p> : <p>Drag 'n' drop some files here, or click to select files</p>}
            </div>

            <div style={{ marginTop: '2rem' }}>
                <input
                    type="text"
                    placeholder="Search assets..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{ padding: '0.5rem', width: '100%', maxWidth: '300px', marginBottom: '1rem' }}
                />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                    {assets.map(asset => (
                        <div key={asset.id} style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
                            <h4>{asset.originalName}</h4>
                            <p>Category: {asset.category}</p>
                            <p>Size: {Math.round(asset.size / 1024)} KB</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
