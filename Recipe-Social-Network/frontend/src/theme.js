import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#bb86fc',
            light: '#d4b0ff',
            dark: '#8858c8',
        },
        secondary: {
            main: '#ffb74d',
            light: '#ffe97d',
            dark: '#c88719',
        },
        background: {
            default: '#0a0a1a',
            paper: '#121228',
        },
        text: {
            primary: '#e8e6f0',
            secondary: '#a8a4b8',
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h3: {
            fontWeight: 800,
            letterSpacing: '-0.02em',
        },
        h4: {
            fontWeight: 700,
            letterSpacing: '-0.01em',
        },
        h5: {
            fontWeight: 600,
        },
        h6: {
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 16,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 12,
                    padding: '10px 24px',
                },
                containedPrimary: {
                    background: 'linear-gradient(135deg, #bb86fc 0%, #8858c8 100%)',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #d4b0ff 0%, #bb86fc 100%)',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    background: 'rgba(18, 18, 40, 0.8)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(187, 134, 252, 0.12)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                        transform: 'translateY(-4px)',
                        border: '1px solid rgba(187, 134, 252, 0.3)',
                        boxShadow: '0 20px 60px rgba(187, 134, 252, 0.15)',
                    },
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 12,
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
    },
});

export default theme;
