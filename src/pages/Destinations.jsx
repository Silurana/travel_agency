import { useState } from 'react';
import { Box, Container, Typography, Grid, TextField, InputAdornment, Button, Chip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DestinationCard from '../components/DestinationCard';
import { destinations } from '../data/destinations';

const categories = ['All', 'Romantic', 'Tropical', 'Cultural', 'Adventure', 'Coastal', 'Historical'];

const Destinations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          dest.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || dest.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Box sx={{ pt: 12, pb: 10, minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', mb: 8, px: 2 }}>
          <Typography variant="overline" color="secondary.main" fontWeight="bold">EXPLORE</Typography>
          <Typography variant="h2" component="h1" fontWeight="bold" sx={{ mt: 1, mb: 3, fontFamily: 'Inter' }}>
            Our Destinations
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', fontWeight: 400 }}>
            Discover our curated selection of the world's most spectacular locations, each offering a unique and unforgettable experience.
          </Typography>
        </Box>

        {/* Search and Filter */}
        <Box sx={{ mb: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <TextField
            variant="outlined"
            placeholder="Search destinations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ width: { xs: '100%', md: '50%' }, bgcolor: 'white', borderRadius: 2 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
                sx: { borderRadius: '50px' }
              }
            }}
          />
          
          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1 }}>
            {categories.map((category) => (
              <Chip
                key={category}
                label={category}
                clickable
                onClick={() => setActiveCategory(category)}
                color={activeCategory === category ? 'secondary' : 'default'}
                variant={activeCategory === category ? 'filled' : 'outlined'}
                sx={{ 
                  px: 2, 
                  py: 2.5, 
                  fontSize: '0.9rem', 
                  borderRadius: '50px',
                  fontWeight: activeCategory === category ? 'bold' : 'normal',
                  color: activeCategory === category ? 'white' : 'inherit'
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Results */}
        <Grid container spacing={4}>
          {filteredDestinations.length > 0 ? (
            filteredDestinations.map(dest => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={dest.id}>
                <DestinationCard destination={dest} />
              </Grid>
            ))
          ) : (
            <Grid size={{ xs: 12 }}>
              <Box sx={{ textAlign: 'center', py: 10 }}>
                <Typography variant="h5" color="text.secondary">
                  No destinations found matching your criteria.
                </Typography>
                <Button 
                  variant="outlined" 
                  sx={{ mt: 3, borderRadius: '50px' }}
                  onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}
                >
                  Clear Filters
                </Button>
              </Box>
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
};

export default Destinations;
