const express = require('express');
const redis = require('redis');
const axios = require('axios');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors());

// Initialize Redis Client without aggressive reconnects
const redisClient = redis.createClient({
    url: 'redis://localhost:6379',
    socket: {
        reconnectStrategy: false
    }
});

// Suppress global redis errors printing loudly in terminal
redisClient.on('error', () => { });

// Connect Redis Client
(async () => {
    try {
        await redisClient.connect();
        console.log('Connected to Redis');
    } catch (e) {
        console.warn('Could not connect to Redis, caching is disabled temporarily. Is Redis running?');
    }
})();

// Helper function to fetch data and cache it
async function getCachedData(key, fetcher, expirationInSecs = 60) {
    if (redisClient.isReady) {
        try {
            const cachedData = await redisClient.get(key);
            if (cachedData) {
                console.log(`Cache hit for ${key}`);
                return JSON.parse(cachedData);
            }
        } catch (e) {
            // silent
        }
    }

    console.log(`Cache miss for ${key}, fetching fresh data...`);
    const data = await fetcher();

    if (redisClient.isReady && data) {
        try {
            await redisClient.set(key, JSON.stringify(data), {
                EX: expirationInSecs
            });
        } catch (e) {
            // silent
        }
    }

    return data;
}

// Dummy data fallback if API is blocked (429 Too Many Requests)
const getFallbackPrices = () => ({
    bitcoin: { usd: 62000, usd_24h_change: 2.5 },
    ethereum: { usd: 3400, usd_24h_change: 1.2 },
    cardano: { usd: 0.55, usd_24h_change: -0.5 },
    solana: { usd: 140, usd_24h_change: 5.1 },
    polkadot: { usd: 8.5, usd_24h_change: 0.8 }
});

const getFallbackHistory = (basePrice = 100) => {
    const timestamp = Date.now();
    return {
        prices: Array.from({ length: 7 }).map((_, i) => [
            timestamp - (7 - i) * 86400000,
            basePrice + (Math.random() * 20 - 10)
        ])
    };
};

// Routes

// 1. Get current prices for major cryptos
app.get('/api/prices', async (req, res) => {
    const ids = req.query.ids || 'bitcoin,ethereum,cardano,solana,polkadot';
    try {
        const data = await getCachedData(`prices_${ids}`, async () => {
            const response = await axios.get('https://api.coingecko.com/api/v3/simple/price', {
                params: {
                    ids: ids,
                    vs_currencies: 'usd',
                    include_24hr_change: 'true'
                }
            });
            return response.data;
        }, 120);

        res.json(data);
    } catch (error) {
        if (error.response && error.response.status === 429) {
            console.log('CoinGecko API Rate Limited (429). Returning fallback dummy prices.');
            return res.json(getFallbackPrices());
        }
        res.status(500).json({ error: 'Failed to fetch prices' });
    }
});

// 2. Get historical charts for a single crypto
app.get('/api/history/:id', async (req, res) => {
    const { id } = req.params;
    const days = req.query.days || '7';
    try {
        const data = await getCachedData(`history_${id}_${days}`, async () => {
            const response = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}/market_chart`, {
                params: {
                    vs_currency: 'usd',
                    days: days
                }
            });
            return response.data;
        }, 3600);

        res.json(data);
    } catch (error) {
        if (error.response && error.response.status === 429) {
            console.log(`CoinGecko API Rate Limited (429). Returning fallback dummy history for ${id}.`);
            return res.json(getFallbackHistory(id === 'bitcoin' ? 62000 : 3400));
        }
        res.status(500).json({ error: 'Failed to fetch historical data' });
    }
});

app.listen(port, () => {
    console.log(`Crypto Dashboard Backend running at http://localhost:${port}`);
});
