import { useState, useEffect } from 'react';
import {
    ThemeProvider,
    CssBaseline,
    Container,
    Typography,
    TextField,
    Button,
    Box,
    Card,
    CardContent,
    Chip,
    Stack,
    CircularProgress,
    Alert,
    Divider,
    IconButton,
    Fade,
    Paper,
} from '@mui/material';
import theme from './theme';
import axios from 'axios';

function App() {
    const [ingredientInput, setIngredientInput] = useState('');
    const [ingredients, setIngredients] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [generatedRecipe, setGeneratedRecipe] = useState(null);

    useEffect(() => {
        fetchRecipes();
    }, []);

    const fetchRecipes = async () => {
        try {
            const res = await axios.get('/api/recipes');
            setRecipes(res.data);
        } catch (err) {
            console.error('Failed to fetch recipes:', err);
        }
    };

    const addIngredient = () => {
        const trimmed = ingredientInput.trim();
        if (trimmed && !ingredients.includes(trimmed)) {
            setIngredients([...ingredients, trimmed]);
            setIngredientInput('');
        }
    };

    const removeIngredient = (ingredient) => {
        setIngredients(ingredients.filter((i) => i !== ingredient));
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addIngredient();
        }
    };

    const generateRecipe = async () => {
        if (ingredients.length === 0) {
            setError('Please add at least one ingredient.');
            return;
        }
        setError('');
        setLoading(true);
        setGeneratedRecipe(null);
        try {
            const res = await axios.post('/api/recipes/generate', {
                ingredients,
            });
            setGeneratedRecipe(res.data);
            setIngredients([]);
            fetchRecipes();
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to generate recipe. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box
                sx={{
                    minHeight: '100vh',
                    py: { xs: 3, md: 6 },
                    px: 2,
                }}
            >
                <Container maxWidth="md">
                    {/* Header */}
                    <Box sx={{ textAlign: 'center', mb: 6 }} className="fade-in-up">
                        <Typography
                            variant="h3"
                            sx={{
                                background: 'linear-gradient(135deg, #a78bfa 0%, #7c3aed 50%, #667eea 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                mb: 1.5,
                                fontSize: { xs: '2rem', md: '3rem' },
                            }}
                        >
                            🍳 AI Recipe Generator
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 480, mx: 'auto' }}>
                            Enter your ingredients and let AI craft a delicious recipe for you
                        </Typography>
                    </Box>

                    {/* Input Section */}
                    <Paper
                        elevation={0}
                        sx={{
                            p: { xs: 3, md: 4 },
                            mb: 4,
                            background: 'rgba(255, 255, 255, 0.04)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: 4,
                        }}
                        className="fade-in-up"
                    >
                        <Typography variant="h6" sx={{ mb: 2.5, color: 'text.primary' }}>
                            Add Your Ingredients
                        </Typography>

                        <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
                            <TextField
                                fullWidth
                                variant="outlined"
                                placeholder="e.g., chicken, garlic, lemon..."
                                value={ingredientInput}
                                onChange={(e) => setIngredientInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                size="medium"
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: 3,
                                        backgroundColor: 'rgba(255,255,255,0.03)',
                                        '& fieldset': {
                                            borderColor: 'rgba(255,255,255,0.1)',
                                        },
                                        '&:hover fieldset': {
                                            borderColor: 'rgba(124, 58, 237, 0.4)',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#7c3aed',
                                        },
                                    },
                                }}
                            />
                            <Button
                                variant="outlined"
                                onClick={addIngredient}
                                sx={{
                                    minWidth: 100,
                                    borderColor: 'rgba(124, 58, 237, 0.4)',
                                    color: '#a78bfa',
                                    '&:hover': {
                                        borderColor: '#7c3aed',
                                        backgroundColor: 'rgba(124, 58, 237, 0.08)',
                                    },
                                }}
                            >
                                + Add
                            </Button>
                        </Stack>

                        {/* Ingredient Chips */}
                        {ingredients.length > 0 && (
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                                {ingredients.map((ing, idx) => (
                                    <Chip
                                        key={idx}
                                        label={ing}
                                        onDelete={() => removeIngredient(ing)}
                                        sx={{
                                            background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(102,126,234,0.2))',
                                            border: '1px solid rgba(124, 58, 237, 0.3)',
                                            color: '#c4b5fd',
                                            '& .MuiChip-deleteIcon': {
                                                color: 'rgba(196, 181, 253, 0.6)',
                                                '&:hover': {
                                                    color: '#ef4444',
                                                },
                                            },
                                        }}
                                    />
                                ))}
                            </Box>
                        )}

                        {error && (
                            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                                {error}
                            </Alert>
                        )}

                        <Button
                            variant="contained"
                            fullWidth
                            onClick={generateRecipe}
                            disabled={loading || ingredients.length === 0}
                            id="generate-recipe-btn"
                            sx={{
                                py: 1.5,
                                fontSize: '1rem',
                                background: 'linear-gradient(135deg, #7c3aed 0%, #667eea 100%)',
                                boxShadow: '0 4px 20px rgba(124, 58, 237, 0.3)',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #6d28d9 0%, #4f46e5 100%)',
                                    boxShadow: '0 6px 30px rgba(124, 58, 237, 0.45)',
                                    transform: 'translateY(-1px)',
                                },
                                '&:disabled': {
                                    background: 'rgba(124, 58, 237, 0.2)',
                                    color: 'rgba(255,255,255,0.3)',
                                },
                                transition: 'all 0.2s ease',
                            }}
                        >
                            {loading ? (
                                <Stack direction="row" alignItems="center" spacing={1.5}>
                                    <CircularProgress size={22} sx={{ color: 'white' }} />
                                    <span>Generating Recipe...</span>
                                </Stack>
                            ) : (
                                '✨ Generate Recipe'
                            )}
                        </Button>
                    </Paper>

                    {/* Generated Recipe */}
                    {generatedRecipe && (
                        <Fade in timeout={600}>
                            <Card
                                sx={{
                                    mb: 4,
                                    background: 'linear-gradient(145deg, rgba(124,58,237,0.12), rgba(102,126,234,0.08))',
                                    backdropFilter: 'blur(20px)',
                                    border: '1px solid rgba(124, 58, 237, 0.25)',
                                    borderRadius: 4,
                                    overflow: 'visible',
                                    position: 'relative',
                                }}
                            >
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        top: -12,
                                        left: 24,
                                        px: 2,
                                        py: 0.5,
                                        background: 'linear-gradient(135deg, #7c3aed, #667eea)',
                                        borderRadius: 2,
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                        letterSpacing: '0.05em',
                                        boxShadow: '0 2px 12px rgba(124, 58, 237, 0.4)',
                                    }}
                                >
                                    ✨ JUST GENERATED
                                </Box>
                                <CardContent sx={{ p: { xs: 3, md: 4 }, pt: { xs: 4, md: 5 } }}>
                                    <Typography variant="h5" sx={{ mb: 2.5, color: '#c4b5fd' }}>
                                        {generatedRecipe.title}
                                    </Typography>

                                    <Typography variant="subtitle2" sx={{ color: 'text.secondary', mb: 1.5, textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '0.7rem' }}>
                                        Ingredients
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                                        {generatedRecipe.ingredients_used.map((ing, idx) => (
                                            <Chip
                                                key={idx}
                                                label={ing}
                                                size="small"
                                                sx={{
                                                    background: 'rgba(16, 185, 129, 0.12)',
                                                    border: '1px solid rgba(16, 185, 129, 0.25)',
                                                    color: '#6ee7b7',
                                                }}
                                            />
                                        ))}
                                    </Box>

                                    <Typography variant="subtitle2" sx={{ color: 'text.secondary', mb: 1.5, textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '0.7rem' }}>
                                        Instructions
                                    </Typography>
                                    <Stack spacing={1.5}>
                                        {generatedRecipe.instructions.map((step, idx) => (
                                            <Box key={idx} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                                                <Box
                                                    sx={{
                                                        minWidth: 28,
                                                        height: 28,
                                                        borderRadius: '50%',
                                                        background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(102,126,234,0.3))',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: '0.75rem',
                                                        fontWeight: 700,
                                                        color: '#a78bfa',
                                                        flexShrink: 0,
                                                        mt: 0.2,
                                                    }}
                                                >
                                                    {idx + 1}
                                                </Box>
                                                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                                                    {step}
                                                </Typography>
                                            </Box>
                                        ))}
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Fade>
                    )}

                    {/* Recipe History */}
                    {recipes.length > 0 && (
                        <Box className="fade-in-up">
                            <Typography variant="h6" sx={{ mb: 3, color: 'text.secondary' }}>
                                📖 Recipe History
                            </Typography>
                            <Stack spacing={2}>
                                {recipes.map((recipe, idx) => (
                                    <Card
                                        key={recipe._id || idx}
                                        sx={{
                                            background: 'rgba(255, 255, 255, 0.03)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255, 255, 255, 0.06)',
                                            borderRadius: 3,
                                            transition: 'all 0.25s ease',
                                            '&:hover': {
                                                border: '1px solid rgba(124, 58, 237, 0.2)',
                                                transform: 'translateY(-2px)',
                                                boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
                                            },
                                        }}
                                    >
                                        <CardContent sx={{ p: 3 }}>
                                            <Typography variant="h6" sx={{ mb: 1.5, fontSize: '1.05rem' }}>
                                                {recipe.title}
                                            </Typography>
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2 }}>
                                                {recipe.ingredients_used.map((ing, i) => (
                                                    <Chip
                                                        key={i}
                                                        label={ing}
                                                        size="small"
                                                        sx={{
                                                            fontSize: '0.7rem',
                                                            height: 24,
                                                            background: 'rgba(255,255,255,0.05)',
                                                            border: '1px solid rgba(255,255,255,0.08)',
                                                            color: 'text.secondary',
                                                        }}
                                                    />
                                                ))}
                                            </Box>
                                            <Divider sx={{ mb: 2, borderColor: 'rgba(255,255,255,0.05)' }} />
                                            <Stack spacing={1}>
                                                {recipe.instructions.map((step, i) => (
                                                    <Typography key={i} variant="body2" sx={{ color: 'text.secondary', pl: 2, borderLeft: '2px solid rgba(124, 58, 237, 0.2)', lineHeight: 1.6 }}>
                                                        {step}
                                                    </Typography>
                                                ))}
                                            </Stack>
                                        </CardContent>
                                    </Card>
                                ))}
                            </Stack>
                        </Box>
                    )}

                    {/* Footer */}
                    <Box sx={{ textAlign: 'center', mt: 8, mb: 2 }}>
                        <Typography variant="caption" sx={{ color: 'rgba(160, 160, 184, 0.5)' }}>
                            Built with FastAPI, Motor, React & Material UI · BSD 3-Clause License
                        </Typography>
                    </Box>
                </Container>
            </Box>
        </ThemeProvider>
    );
}

export default App;
