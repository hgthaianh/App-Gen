import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Container,
    Card,
    CardContent,
    TextField,
    Button,
    Typography,
    Box,
    Alert,
} from '@mui/material';
import { MenuBook as MenuBookIcon } from '@mui/icons-material';
import api from '../api';
import { useAuth } from '../AuthContext';

export default function CreateRecipePage() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [ingredients, setIngredients] = useState('');
    const [instructions, setInstructions] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    if (!user) {
        return (
            <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
                <Alert severity="warning">Please log in to create a recipe.</Alert>
            </Container>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await api.post('/recipes', {
                title,
                description,
                ingredients,
                instructions,
                imageUrl,
            });
            navigate(`/recipe/${res.data.id}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create recipe');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="md" sx={{ py: 5 }}>
            <Box className="animate-fade-in">
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <MenuBookIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>
                        Share a Recipe
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        Share your culinary masterpiece with the community
                    </Typography>
                </Box>

                <Card sx={{ p: 2 }}>
                    <CardContent>
                        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

                        <Box component="form" onSubmit={handleSubmit}>
                            <TextField
                                id="recipe-title"
                                fullWidth
                                label="Recipe Title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                sx={{ mb: 3 }}
                            />
                            <TextField
                                id="recipe-description"
                                fullWidth
                                label="Description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                                multiline
                                rows={3}
                                sx={{ mb: 3 }}
                            />
                            <TextField
                                id="recipe-ingredients"
                                fullWidth
                                label="Ingredients"
                                placeholder="Enter each ingredient on a new line"
                                value={ingredients}
                                onChange={(e) => setIngredients(e.target.value)}
                                required
                                multiline
                                rows={5}
                                sx={{ mb: 3 }}
                            />
                            <TextField
                                id="recipe-instructions"
                                fullWidth
                                label="Instructions"
                                placeholder="Enter step-by-step instructions"
                                value={instructions}
                                onChange={(e) => setInstructions(e.target.value)}
                                required
                                multiline
                                rows={6}
                                sx={{ mb: 3 }}
                            />
                            <TextField
                                id="recipe-image"
                                fullWidth
                                label="Image URL (optional)"
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                sx={{ mb: 4 }}
                                helperText="Paste a URL to a food photo"
                            />
                            <Button
                                id="recipe-submit"
                                type="submit"
                                fullWidth
                                variant="contained"
                                size="large"
                                disabled={loading}
                                sx={{ py: 1.5 }}
                            >
                                {loading ? 'Publishing...' : 'Publish Recipe'}
                            </Button>
                        </Box>
                    </CardContent>
                </Card>
            </Box>
        </Container>
    );
}
