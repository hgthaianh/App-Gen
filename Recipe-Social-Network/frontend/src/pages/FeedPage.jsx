import React, { useState, useEffect } from 'react';
import {
    Container,
    Grid,
    Typography,
    Box,
    CircularProgress,
    Alert,
} from '@mui/material';
import { Restaurant as RestaurantIcon } from '@mui/icons-material';
import api from '../api';
import RecipeCard from '../components/RecipeCard';

export default function FeedPage() {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                const res = await api.get('/recipes');
                setRecipes(res.data);
            } catch (err) {
                setError('Failed to load recipes');
            } finally {
                setLoading(false);
            }
        };
        fetchRecipes();
    }, []);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
                <CircularProgress sx={{ color: 'primary.main' }} />
            </Box>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <Box className="animate-fade-in" sx={{ textAlign: 'center', mb: 6 }}>
                <Box
                    sx={{
                        display: 'inline-flex',
                        p: 2,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, rgba(187,134,252,0.15), rgba(255,183,77,0.1))',
                        mb: 2,
                    }}
                >
                    <RestaurantIcon sx={{ fontSize: 48, color: 'primary.main' }} />
                </Box>
                <Typography variant="h3" sx={{ mb: 1 }}>
                    Discover Recipes
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mx: 'auto' }}>
                    Explore delicious recipes shared by our community. Get inspired, cook, and share your own!
                </Typography>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 4 }}>{error}</Alert>}

            {recipes.length === 0 && !error ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h5" color="text.secondary" gutterBottom>
                        No recipes yet
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Be the first to share a recipe! Click "New Recipe" to get started.
                    </Typography>
                </Box>
            ) : (
                <Grid container spacing={3}>
                    {recipes.map((recipe, index) => (
                        <Grid
                            item
                            xs={12}
                            sm={6}
                            md={4}
                            key={recipe.id}
                            className="animate-fade-in"
                            sx={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
                        >
                            <RecipeCard recipe={recipe} />
                        </Grid>
                    ))}
                </Grid>
            )}
        </Container>
    );
}
