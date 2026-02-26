import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Box,
    Avatar,
    Menu,
    MenuItem,
    Container,
} from '@mui/material';
import {
    Restaurant as RestaurantIcon,
    Add as AddIcon,
    Person as PersonIcon,
} from '@mui/icons-material';
import { useAuth } from '../AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState(null);

    const handleMenu = (e) => setAnchorEl(e.currentTarget);
    const handleClose = () => setAnchorEl(null);

    const handleLogout = () => {
        logout();
        handleClose();
        navigate('/');
    };

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                background: 'rgba(10, 10, 26, 0.85)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(187, 134, 252, 0.1)',
            }}
        >
            <Container maxWidth="lg">
                <Toolbar disableGutters sx={{ gap: 2 }}>
                    <RestaurantIcon sx={{ color: 'primary.main', fontSize: 32 }} />
                    <Typography
                        variant="h6"
                        component={Link}
                        to="/"
                        sx={{
                            flexGrow: 1,
                            textDecoration: 'none',
                            color: 'white',
                            fontWeight: 800,
                            background: 'linear-gradient(135deg, #bb86fc, #ffb74d)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}
                    >
                        RecipeSocial
                    </Typography>

                    {user ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                component={Link}
                                to="/create"
                                size="small"
                            >
                                New Recipe
                            </Button>
                            <IconButton onClick={handleMenu} size="small">
                                <Avatar
                                    sx={{
                                        bgcolor: 'primary.main',
                                        width: 36,
                                        height: 36,
                                        fontSize: 16,
                                        fontWeight: 700,
                                    }}
                                >
                                    {user.username?.[0]?.toUpperCase() || 'U'}
                                </Avatar>
                            </IconButton>
                            <Menu
                                anchorEl={anchorEl}
                                open={Boolean(anchorEl)}
                                onClose={handleClose}
                                PaperProps={{
                                    sx: {
                                        background: 'rgba(18, 18, 40, 0.95)',
                                        backdropFilter: 'blur(20px)',
                                        border: '1px solid rgba(187, 134, 252, 0.15)',
                                        mt: 1,
                                    },
                                }}
                            >
                                <MenuItem
                                    onClick={() => { handleClose(); navigate(`/profile/${user.id}`); }}
                                >
                                    <PersonIcon sx={{ mr: 1 }} /> Profile
                                </MenuItem>
                                <MenuItem onClick={handleLogout}>Logout</MenuItem>
                            </Menu>
                        </Box>
                    ) : (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button component={Link} to="/login" variant="outlined" size="small"
                                sx={{ borderColor: 'rgba(187,134,252,0.4)', color: 'primary.light' }}
                            >
                                Login
                            </Button>
                            <Button component={Link} to="/register" variant="contained" size="small">
                                Sign Up
                            </Button>
                        </Box>
                    )}
                </Toolbar>
            </Container>
        </AppBar>
    );
}
