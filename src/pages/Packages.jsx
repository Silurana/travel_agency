import { Box, Container, Typography, Grid } from '@mui/material';
import PackageCard from '../components/PackageCard';
import { packages } from '../data/packages';

const Packages = () => {
  return (
    <Box sx={{ pt: { xs: 12, md: 15 }, pb: { xs: 8, md: 12 }, minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 10 }, px: 2 }}>
          <Typography variant="overline" color="secondary.main" fontWeight="bold" sx={{ letterSpacing: '0.1em' }}>
            ITINERARIES
          </Typography>
          <Typography 
            variant="h2" 
            component="h1" 
            fontWeight="bold" 
            sx={{ 
              mt: 1, 
              mb: 3, 
              fontFamily: 'Inter',
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' }
            }}
          >
            Curated Packages
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary" 
            sx={{ 
              maxWidth: 800, 
              mx: 'auto', 
              fontWeight: 400,
              fontSize: { xs: '1rem', sm: '1.25rem' }
            }}
          >
            Our expert designers have crafted these comprehensive packages to ensure a seamless, luxurious, and unforgettable journey.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {packages.map(pkg => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={pkg.id}>
              <PackageCard pkg={pkg} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Packages;
