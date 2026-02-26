import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
    Container,
    Grid,
    Typography,
    Box,
    Avatar,
    CircularProgress,
    Divider,
    Chip,
} from '@mui/material';
import {
    Restaurant as RestaurantIcon,
    CalendarToday as CalendarIcon,
} from '@mui/icons-material';
import api from '../api';
import RecipeCard from '../components/RecipeCard';

export default function ProfilePage() {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [userRes, recipesRes] = await Promise.all([
                    api.get(`/users/${id}`),
                    api.get(`/recipes/user/${id}`),
                ]);
                setProfile(userRes.data);
                setRecipes(recipesRes.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!profile) {
        return (
            <Container maxWidth="md" sx={{ py: 5, textAlign: 'center' }}>
                <Typography variant="h5" color="text.secondary">User not found</Typography>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <Box className="animate-fade-in">
                {/* Profile Header */}
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        alignItems: { xs: 'center', sm: 'flex-start' },
                        gap: 4,
                        mb: 5,
                        p: 4,
                        borderRadius: 4,
                        background: 'rgba(18,18,40,0.6)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(187,134,252,0.12)',
                    }}
                >
                    <Avatar
                        sx={{
                            width: 100,
                            height: 100,
                            fontSize: 40,
                            fontWeight: 800,
                            bgcolor: 'primary.main',
                            background: 'linear-gradient(135deg, #bb86fc 0%, #ffb74d 100%)',
                        }}
                    >
                        {profile.username?.[0]?.toUpperCase() || 'U'}
                    </Avatar>
                    <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
                        <Typography variant="h4" sx={{ fontWeight: 800 }}>
                            {profile.username}
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                            {profile.bio || 'No bio yet'}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 2, mt: 2, justifyContent: { xs: 'center', sm: 'flex-start' } }}>
                            <Chip
                                icon={<RestaurantIcon />}
                                label={`${recipes.length} recipes`}
                                variant="outlined"
                                sx={{ borderColor: 'rgba(187,134,252,0.3)' }}
                            />
                            <Chip
                                icon={<CalendarIcon />}
                                label={`Joined ${new Date(profile.createdAt).toLocaleDateString()}`}
                                variant="outlined"
                                sx={{ borderColor: 'rgba(187,134,252,0.3)' }}
                            />
                        </Box>
                    </Box>
                </Box>

                <Divider sx={{ borderColor: 'rgba(187,134,252,0.1)', mb: 4 }} />

                <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
                    Recipes by {profile.username}
                </Typography>

                {recipes.length === 0 ? (
                    <Box sx={{ textAlign: 'center', py: 8 }}>
                        <Typography variant="body1" color="text.secondary">
                            No recipes shared yet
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
            </Box>
        </Container>
    );
}
