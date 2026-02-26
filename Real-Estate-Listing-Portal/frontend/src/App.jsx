import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from 'leaflet';

// Fix typical Leaflet icon issue with Vite/Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function App() {
    const [properties, setProperties] = useState([]);
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [bedrooms, setBedrooms] = useState("");

    const fetchProperties = () => {
        const params = new URLSearchParams();
        if (minPrice) params.append("minPrice", minPrice);
        if (maxPrice) params.append("maxPrice", maxPrice);
        if (bedrooms) params.append("bedrooms", bedrooms);

        fetch(`http://localhost:4000/properties?${params.toString()}`)
            .then((res) => res.json())
            .then((data) => setProperties(data))
            .catch((err) => console.log(err));
    };

    useEffect(() => {
        // Fallback Mock Data if Backend fails
        setProperties([
            { id: 1, title: 'Luxury Villa', price: 1500000, bedrooms: 5, latitude: 10.762622, longitude: 106.660172, agentName: 'John Doe', agentEmail: 'john@realty.com' },
            { id: 2, title: 'City Apartment', price: 400000, bedrooms: 2, latitude: 10.776889, longitude: 106.700806, agentName: 'Anna Smith', agentEmail: 'anna@realty.com' },
            { id: 3, title: 'Suburban Home', price: 750000, bedrooms: 3, latitude: 10.823099, longitude: 106.629662, agentName: 'Bob Lee', agentEmail: 'bob@realty.com' }
        ]);
        fetchProperties();
    }, []);

    return (
        <div style={{ display: "flex", height: "100vh", fontFamily: "sans-serif" }}>
            <div style={{ width: "350px", padding: "1.5rem", background: "#f8f9fa", borderRight: "1px solid #ddd", overflowY: "auto" }}>
                <h2>Real Estate Portal</h2>

                <div style={{ marginBottom: "1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <label>Min Price ($):</label>
                    <input type="number" value={minPrice} onChange={e => setMinPrice(e.target.value)} style={{ padding: "0.5rem" }} />

                    <label>Max Price ($):</label>
                    <input type="number" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} style={{ padding: "0.5rem" }} />

                    <label>Bedrooms:</label>
                    <input type="number" value={bedrooms} onChange={e => setBedrooms(e.target.value)} style={{ padding: "0.5rem" }} />

                    <button onClick={fetchProperties} style={{ padding: "0.75rem", background: "#007bff", color: "white", border: "none", cursor: "pointer", marginTop: "1rem" }}>
                        Apply Filters
                    </button>
                </div>

                <div>
                    <h3>{properties.length} Properties Found</h3>
                    {properties.map(p => (
                        <div key={p.id} style={{ border: "1px solid #ccc", padding: "1rem", marginBottom: "1rem", background: "white" }}>
                            <h4>{p.title}</h4>
                            <p><strong>${p.price.toLocaleString()}</strong></p>
                            <p>{p.bedrooms} Beds</p>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ flex: 1, position: "relative" }}>
                <MapContainer center={[10.762622, 106.660172]} zoom={12} style={{ height: "100%", width: "100%", zIndex: 0 }}>
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution="&copy; OpenStreetMap contributors"
                    />
                    {properties.map(p => (
                        <Marker key={p.id} position={[p.latitude, p.longitude]}>
                            <Popup>
                                <div style={{ padding: "0.5rem" }}>
                                    <h3 style={{ margin: "0 0 0.5rem 0" }}>{p.title}</h3>
                                    <p style={{ margin: "0 0 0.5rem 0" }}>Price: <strong>${p.price.toLocaleString()}</strong></p>
                                    <p style={{ margin: "0 0 0.5rem 0" }}>Beds: {p.bedrooms}</p>
                                    <hr style={{ margin: "0.5rem 0" }} />
                                    <p style={{ margin: "0" }}><strong>Agent:</strong> {p.agentName}</p>
                                    <a href={`mailto:${p.agentEmail}`}>{p.agentEmail}</a>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>
        </div>
    );
}
