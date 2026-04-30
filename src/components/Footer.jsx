import { Box, Container, Grid, Typography, IconButton, Divider } from '@mui/material';
import { Link } from 'react-router-dom';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const Footer = () => {
  return (
    <Box sx={{ bgcolor: 'primary.main', color: 'white', pt: 10, pb: 4 }}>
      <Container maxWidth="xl">
        <Grid container spacing={5}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <FlightTakeoffIcon sx={{ mr: 1, color: 'secondary.main' }} />
              <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: '.1rem' }}>
                LUXURY
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'gray.400', mb: 3, pr: { md: 5 } }} className="text-gray-400">
              Curating exceptional travel experiences for the discerning explorer. Discover the world in unparalleled luxury and comfort with our meticulously crafted journeys.
            </Typography>
            <Box>
              <IconButton sx={{ color: 'white', '&:hover': { color: 'secondary.main' } }}><FacebookIcon /></IconButton>
              <IconButton sx={{ color: 'white', '&:hover': { color: 'secondary.main' } }}><TwitterIcon /></IconButton>
              <IconButton sx={{ color: 'white', '&:hover': { color: 'secondary.main' } }}><InstagramIcon /></IconButton>
              <IconButton sx={{ color: 'white', '&:hover': { color: 'secondary.main' } }}><LinkedInIcon /></IconButton>
            </Box>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: 'secondary.main' }}>
              Company
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link to="/about" className="text-gray-400 hover:text-white transition-colors duration-300">About Us</Link>
              <Link to="/careers" className="text-gray-400 hover:text-white transition-colors duration-300">Careers</Link>
              <Link to="/news" className="text-gray-400 hover:text-white transition-colors duration-300">Press & News</Link>
              <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors duration-300">Privacy Policy</Link>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: 'secondary.main' }}>
              Explore
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link to="/destinations" className="text-gray-400 hover:text-white transition-colors duration-300">Destinations</Link>
              <Link to="/packages" className="text-gray-400 hover:text-white transition-colors duration-300">Packages</Link>
              <Link to="/tours" className="text-gray-400 hover:text-white transition-colors duration-300">Tours</Link>
              <Link to="/blog" className="text-gray-400 hover:text-white transition-colors duration-300">Travel Blog</Link>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: 'secondary.main' }}>
              Contact
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }} className="text-gray-400">
              <Typography variant="body2">123 Luxury Avenue, Suite 500</Typography>
              <Typography variant="body2">New York, NY 10001</Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>+1 (800) 123-4567</Typography>
              <Typography variant="body2">concierge@lumieretravel.com</Typography>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ mt: 8, mb: 4, borderColor: 'rgba(255,255,255,0.1)' }} />
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="body2" className="text-gray-500">
            &copy; {new Date().getFullYear()} Luxury Travel Agency. All rights reserved.
          </Typography>
          <Typography variant="body2" className="text-gray-500">
            Designed for the Premium Explorer.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
