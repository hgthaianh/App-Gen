import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, Search, MapPin, Wind, Droplets, Sun, Star, CloudRain, CloudLightning, Snowflake } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

function App() {
    const [city, setCity] = useState('');
    const [weatherData, setWeatherData] = useState(null);
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchFavorites();
        handleSearch('London');
    }, []);

    const fetchFavorites = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/favorites`);
            setFavorites(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSearch = async (searchCity = city) => {
        if (!searchCity.trim()) return;
        setLoading(true);
        setError('');
        try {
            const res = await axios.get(`${API_BASE_URL}/weather/${searchCity}`);
            setWeatherData(res.data);
        } catch (err) {
            setError('Failed to fetch weather data.');
        } finally {
            setLoading(false);
        }
    };

    const toggleFavorite = async () => {
        if (!weatherData) return;
        const isFav = favorites.some((f) => f.city === weatherData.city);
        try {
            if (isFav) {
                await axios.delete(`${API_BASE_URL}/favorites/${weatherData.city}`);
            } else {
                await axios.post(`${API_BASE_URL}/favorites`, { city: weatherData.city });
            }
            fetchFavorites();
        } catch (err) {
            console.error(err);
        }
    };

    const getWeatherIcon = (condition) => {
        switch (condition) {
            case 'Sunny': return <Sun className="w-12 h-12 text-yellow-400" />;
            case 'Cloudy': return <Cloud className="w-12 h-12 text-gray-400" />;
            case 'Rain': return <CloudRain className="w-12 h-12 text-blue-400" />;
            case 'Drizzle': return <CloudRain className="w-12 h-12 text-blue-300" />;
            case 'Snow': return <Snowflake className="w-12 h-12 text-blue-200" />;
            case 'Thunderstorm': return <CloudLightning className="w-12 h-12 text-purple-500" />;
            default: return <Sun className="w-12 h-12 text-yellow-400" />;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white text-gray-800 p-4 md:p-8 font-sans">
            <div className="max-w-4xl mx-auto">
                <header className="flex flex-col md:flex-row justify-between items-center mb-10">
                    <div className="flex items-center gap-3 mb-4 md:mb-0">
                        <Cloud className="text-blue-500 w-8 h-8" />
                        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                            Weather Forecast Hub
                        </h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <input
                                type="text"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                placeholder="Search city..."
                                className="pl-10 pr-4 py-2 rounded-full border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/50 backdrop-blur-sm transition-all"
                            />
                            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
                        </div>
                        <button
                            onClick={() => handleSearch()}
                            className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-colors shadow-sm"
                        >
                            <Search className="w-5 h-5" />
                        </button>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="md:col-span-3 space-y-6">
                        <AnimatePresence mode="wait">
                            {loading ? (
                                <motion.div
                                    key="loading"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex justify-center items-center h-64 bg-white/40 backdrop-blur-md rounded-3xl border border-white/50 shadow-xl"
                                >
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                                </motion.div>
                            ) : error ? (
                                <motion.div
                                    key="error"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="p-6 bg-red-50 text-red-500 rounded-3xl border border-red-100 text-center shadow-sm"
                                >
                                    {error}
                                </motion.div>
                            ) : weatherData ? (
                                <motion.div
                                    key="content"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 border border-white shadow-2xl relative overflow-hidden mb-8">
                                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>

                                        <div className="flex justify-between items-start relative z-10">
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <MapPin className="w-6 h-6 text-gray-400" />
                                                    <h2 className="text-4xl font-light tracking-tight">{weatherData.city}</h2>
                                                </div>
                                                <p className="text-gray-500 mb-8 capitalize">{weatherData.current.condition}</p>
                                                <div className="flex items-baseline gap-2">
                                                    <span className="text-7xl font-light">{weatherData.current.temp}°</span>
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-center">
                                                <button
                                                    onClick={toggleFavorite}
                                                    className="mb-4 p-2 rounded-full hover:bg-gray-100/50 transition-colors"
                                                >
                                                    <Star
                                                        className={`w-8 h-8 ${favorites.some((f) => f.city === weatherData.city)
                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                : 'text-gray-300'
                                                            }`}
                                                    />
                                                </button>
                                                {getWeatherIcon(weatherData.current.condition)}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-gray-100 relative z-10">
                                            <div className="flex items-center gap-3">
                                                <div className="p-3 bg-blue-50 rounded-2xl">
                                                    <Droplets className="w-6 h-6 text-blue-500" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-500">Humidity</p>
                                                    <p className="font-semibold">{weatherData.current.humidity}%</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="p-3 bg-blue-50 rounded-2xl">
                                                    <Wind className="w-6 h-6 text-blue-500" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-500">Wind</p>
                                                    <p className="font-semibold">{weatherData.current.wind_speed} km/h</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-semibold mb-4 text-gray-700">7-Day Forecast</h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
                                        {weatherData.forecast.map((day, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: idx * 0.1 }}
                                                className="bg-white/50 backdrop-blur-md p-4 rounded-2xl border border-white shadow-lg text-center hover:bg-white/80 transition-colors cursor-pointer"
                                            >
                                                <p className="text-sm text-gray-500 font-medium mb-2">{day.day.substring(0, 3)}</p>
                                                <div className="flex justify-center mb-2">
                                                    {getWeatherIcon(day.condition)}
                                                </div>
                                                <div className="flex justify-center gap-2 text-sm">
                                                    <span className="font-semibold">{day.temp_max}°</span>
                                                    <span className="text-gray-400">{day.temp_min}°</span>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            ) : null}
                        </AnimatePresence>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white/40 backdrop-blur-md rounded-3xl p-6 border border-white shadow-xl h-full">
                            <div className="flex items-center gap-2 mb-6">
                                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                                <h3 className="text-lg font-semibold text-gray-700">Favorites</h3>
                            </div>
                            {favorites.length === 0 ? (
                                <p className="text-sm text-gray-500 italic text-center py-8">No favorites yet.</p>
                            ) : (
                                <ul className="space-y-3">
                                    {favorites.map((fav) => (
                                        <motion.li
                                            key={fav.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="bg-white/60 p-3 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center group cursor-pointer hover:bg-white transition-colors"
                                            onClick={() => handleSearch(fav.city)}
                                        >
                                            <span className="font-medium">{fav.city}</span>
                                            <MapPin className="w-4 h-4 text-gray-300 group-hover:text-blue-400 transition-colors" />
                                        </motion.li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
