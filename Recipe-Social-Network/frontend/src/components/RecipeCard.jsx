import React from 'react';
import { Link } from 'react-router-dom';
import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Box,
    Avatar,
    Chip,
} from '@mui/material';
import {
    Favorite as FavoriteIcon,
    ChatBubble as ChatIcon,
    AccessTime as TimeIcon,
} from '@mui/icons-material';

export default function RecipeCard({ recipe }) {
    const likeCount = recipe.likes?.length || 0;
    const commentCount = recipe.comments?.length || 0;
    const authorName = recipe.author?.username || 'Unknown';
    const authorInitial = authorName[0]?.toUpperCase() || 'U';

    const defaultImage = `https://picsum.photos/seed/${recipe.id || Math.random()}/600/400`;

    return (
        <Card
            component={Link}
            to={`/recipe/${recipe.id}`}
            sx={{
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                cursor: 'pointer',
            }}
        >
            <CardMedia
                component="img"
                height="200"
                image={recipe.imageUrl || defaultImage}
                alt={recipe.title}
                sx={{
                    objectFit: 'cover',
                    borderBottom: '1px solid rgba(187,134,252,0.08)',
                }}
            />
            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, lineHeight: 1.3 }}>
                    {recipe.title}
                </Typography>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        mb: 2,
                        flexGrow: 1,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}
                >
                    {recipe.description}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar
                            sx={{
                                width: 28,
                                height: 28,
                                fontSize: 13,
                                bgcolor: 'secondary.main',
                                fontWeight: 700,
                            }}
                        >
                            {authorInitial}
                        </Avatar>
                        <Typography variant="caption" color="text.secondary">
                            {authorName}
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Chip
                            icon={<FavoriteIcon sx={{ fontSize: 14 }} />}
                            label={likeCount}
                            size="small"
                            variant="outlined"
                            sx={{
                                borderColor: 'rgba(187,134,252,0.2)',
                                '& .MuiChip-icon': { color: '#ff6b81' },
                                fontSize: 12,
                            }}
                        />
                        <Chip
                            icon={<ChatIcon sx={{ fontSize: 14 }} />}
                            label={commentCount}
                            size="small"
                            variant="outlined"
                            sx={{
                                borderColor: 'rgba(187,134,252,0.2)',
                                fontSize: 12,
                            }}
                        />
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
}
