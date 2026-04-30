import { Box, Typography, Button, Container } from '@mui/material';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <Box
      sx={{
        position: 'relative',
        height: '100vh',
        minHeight: '600px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url("https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=2000")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          zIndex: -2,
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 100%)',
          zIndex: -1,
        }
      }}
    >
      <Container maxWidth="md" sx={{ textAlign: 'center', zIndex: 1, px: { xs: 2, md: 0 } }}>
        <Typography 
          variant="overline" 
          component="div" 
          sx={{ 
            letterSpacing: '0.2em', 
            mb: 2, 
            fontWeight: 600,
            color: 'secondary.main',
            textTransform: 'uppercase'
          }}
        >
          Elevate Your Journey
        </Typography>
        <Typography 
          variant="h1" 
          component="h1" 
          sx={{ 
            fontWeight: 800, 
            fontSize: { xs: '3rem', sm: '4rem', md: '5.5rem' },
            lineHeight: 1.1,
            mb: 3,
            fontFamily: 'Inter, sans-serif'
          }}
        >
          Discover The World In Unparalleled <span style={{ color: '#cda434' }}>Luxury</span>
        </Typography>
        <Typography 
          variant="h5" 
          sx={{ 
            mb: 5, 
            fontWeight: 400,
            opacity: 0.9,
            maxWidth: '800px',
            mx: 'auto',
            fontSize: { xs: '1.1rem', md: '1.3rem' }
          }}
        >
          Exclusive destinations, curated experiences, and unforgettable moments tailored for the discerning traveler.
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexDirection: { xs: 'column', sm: 'row' } }}>
          <Button 
            variant="contained" 
            color="secondary" 
            size="large"
            component={Link}
            to="/destinations"
            sx={{ 
              px: 5, 
              py: 1.5, 
              fontSize: '1.1rem',
              borderRadius: '50px',
              color: 'white',
              boxShadow: '0 10px 20px rgba(205,164,52,0.3)'
            }}
          >
            Explore Destinations
          </Button>
          <Button 
            variant="outlined" 
            size="large"
            component={Link}
            to="/packages"
            sx={{ 
              px: 5, 
              py: 1.5, 
              fontSize: '1.1rem',
              borderRadius: '50px',
              color: 'white',
              borderColor: 'white',
              borderWidth: '2px',
              '&:hover': {
                borderWidth: '2px',
                backgroundColor: 'rgba(255,255,255,0.1)'
              }
            }}
          >
            View Packages
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
