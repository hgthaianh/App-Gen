import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Container,
    Card,
    CardContent,
    CardMedia,
    Typography,
    Box,
    Button,
    IconButton,
    Avatar,
    Divider,
    TextField,
    CircularProgress,
    Chip,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Alert,
} from '@mui/material';
import {
    Favorite as FavoriteIcon,
    FavoriteBorder as FavoriteBorderIcon,
    Delete as DeleteIcon,
    ArrowBack as ArrowBackIcon,
    Send as SendIcon,
    Restaurant as RestaurantIcon,
    ListAlt as ListAltIcon,
} from '@mui/icons-material';
import api from '../api';
import { useAuth } from '../AuthContext';

export default function RecipeDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [recipe, setRecipe] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(0);

    useEffect(() => {
        fetchRecipe();
        fetchComments();
    }, [id]);

    const fetchRecipe = async () => {
        try {
            const res = await api.get(`/recipes/${id}`);
            setRecipe(res.data);
            setLikeCount(res.data.likes?.length || 0);
            if (user) {
                setLiked(res.data.likes?.some((l) => l.user?.id === user.id) || false);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchComments = async () => {
        try {
            const res = await api.get(`/recipes/${id}/comments`);
            setComments(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleLike = async () => {
        if (!user) return navigate('/login');
        try {
            if (liked) {
                await api.delete(`/recipes/${id}/likes`);
                setLiked(false);
                setLikeCount((c) => c - 1);
            } else {
                await api.post(`/recipes/${id}/likes`);
                setLiked(true);
                setLikeCount((c) => c + 1);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim() || !user) return;
        try {
            await api.post(`/recipes/${id}/comments`, { content: newComment });
            setNewComment('');
            fetchComments();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteComment = async (commentId) => {
        try {
            await api.delete(`/comments/${commentId}`);
            fetchComments();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteRecipe = async () => {
        try {
            await api.delete(`/recipes/${id}`);
            navigate('/');
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!recipe) {
        return (
            <Container maxWidth="md" sx={{ py: 5 }}>
                <Alert severity="error">Recipe not found</Alert>
            </Container>
        );
    }

    const defaultImage = `https://picsum.photos/seed/${recipe.id}/800/400`;

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/')}
                sx={{ mb: 3, color: 'text.secondary' }}
            >
                Back to Feed
            </Button>

            <Box className="animate-fade-in">
                <Card sx={{ overflow: 'hidden', mb: 4 }}>
                    <CardMedia
                        component="img"
                        height="350"
                        image={recipe.imageUrl || defaultImage}
                        alt={recipe.title}
                        sx={{ objectFit: 'cover' }}
                    />
                    <CardContent sx={{ p: 4 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                            <Typography variant="h4" sx={{ fontWeight: 800 }}>
                                {recipe.title}
                            </Typography>
                            {user && recipe.author?.id === user.id && (
                                <IconButton onClick={handleDeleteRecipe} color="error" size="small">
                                    <DeleteIcon />
                                </IconButton>
                            )}
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                            <Chip
                                avatar={
                                    <Avatar sx={{ bgcolor: 'secondary.main', fontWeight: 700, fontSize: 13 }}>
                                        {recipe.author?.username?.[0]?.toUpperCase() || 'U'}
                                    </Avatar>
                                }
                                label={recipe.author?.username || 'Unknown'}
                                variant="outlined"
                                sx={{ borderColor: 'rgba(187,134,252,0.2)' }}
                                onClick={() => navigate(`/profile/${recipe.author?.id}`)}
                            />
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <IconButton onClick={handleLike} sx={{ color: liked ? '#ff6b81' : 'text.secondary' }}>
                                    {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                                </IconButton>
                                <Typography variant="body2" color="text.secondary">
                                    {likeCount}
                                </Typography>
                            </Box>
                        </Box>

                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
                            {recipe.description}
                        </Typography>

                        <Divider sx={{ borderColor: 'rgba(187,134,252,0.1)', my: 3 }} />

                        <Box sx={{ mb: 4 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                <ListAltIcon sx={{ color: 'primary.main' }} />
                                <Typography variant="h6">Ingredients</Typography>
                            </Box>
                            <Typography
                                variant="body1"
                                sx={{ whiteSpace: 'pre-line', color: 'text.secondary', lineHeight: 2, pl: 1 }}
                            >
                                {recipe.ingredients}
                            </Typography>
                        </Box>

                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                <RestaurantIcon sx={{ color: 'secondary.main' }} />
                                <Typography variant="h6">Instructions</Typography>
                            </Box>
                            <Typography
                                variant="body1"
                                sx={{ whiteSpace: 'pre-line', color: 'text.secondary', lineHeight: 2, pl: 1 }}
                            >
                                {recipe.instructions}
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>

                {/* Comments Section */}
                <Card sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>
                        Comments ({comments.length})
                    </Typography>

                    {user ? (
                        <Box component="form" onSubmit={handleComment} sx={{ display: 'flex', gap: 2, mb: 3 }}>
                            <TextField
                                id="comment-input"
                                fullWidth
                                size="small"
                                placeholder="Share your thoughts..."
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                            />
                            <IconButton
                                id="comment-submit"
                                type="submit"
                                disabled={!newComment.trim()}
                                sx={{
                                    bgcolor: 'primary.main',
                                    color: 'white',
                                    '&:hover': { bgcolor: 'primary.dark' },
                                    '&:disabled': { bgcolor: 'rgba(187,134,252,0.2)' },
                                }}
                            >
                                <SendIcon />
                            </IconButton>
                        </Box>
                    ) : (
                        <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
                            Please log in to comment
                        </Alert>
                    )}

                    <List sx={{ p: 0 }}>
                        {comments.map((comment) => (
                            <ListItem
                                key={comment.id}
                                alignItems="flex-start"
                                sx={{
                                    borderRadius: 2,
                                    mb: 1,
                                    bgcolor: 'rgba(187,134,252,0.04)',
                                    '&:hover': { bgcolor: 'rgba(187,134,252,0.08)' },
                                }}
                                secondaryAction={
                                    user && comment.user?.id === user.id ? (
                                        <IconButton edge="end" size="small" onClick={() => handleDeleteComment(comment.id)}>
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    ) : null
                                }
                            >
                                <ListItemAvatar>
                                    <Avatar sx={{ bgcolor: 'secondary.dark', fontWeight: 700, fontSize: 14 }}>
                                        {comment.user?.username?.[0]?.toUpperCase() || 'U'}
                                    </Avatar>
                                </ListItemAvatar>
                                <ListItemText
                                    primary={
                                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                            {comment.user?.username || 'Unknown'}
                                        </Typography>
                                    }
                                    secondary={
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                            {comment.content}
                                        </Typography>
                                    }
                                />
                            </ListItem>
                        ))}
                        {comments.length === 0 && (
                            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 3 }}>
                                No comments yet. Be the first to share your thoughts!
                            </Typography>
                        )}
                    </List>
                </Card>
            </Box>
        </Container>
    );
}
