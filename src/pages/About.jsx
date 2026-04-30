import { Box, Container, Typography, Grid, Avatar } from '@mui/material';

const team = [
  { name: 'Elena Rostova', role: 'Founder & CEO', image: 'https://i.pravatar.cc/150?img=9' },
  { name: 'Marcus Sterling', role: 'Head of Operations', image: 'https://i.pravatar.cc/150?img=11' },
  { name: 'Sophia Lin', role: 'Lead Travel Designer', image: 'https://i.pravatar.cc/150?img=5' },
  { name: 'Julian Hayes', role: 'Director of Concierge', image: 'https://i.pravatar.cc/150?img=12' },
];

const About = () => {
  return (
    <Box sx={{ pt: 12, pb: 10 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 10, px: 2 }}>
        <Typography variant="overline" color="secondary.main" fontWeight="bold">OUR STORY</Typography>
        <Typography variant="h2" component="h1" fontWeight="bold" sx={{ mt: 1, mb: 3, fontFamily: 'Inter' }}>
          Crafting Extraordinary Journeys
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', fontWeight: 400 }}>
          Since 2010, Luxury has been redefining the art of travel, offering bespoke itineraries and exclusive access to the world's most captivating destinations.
        </Typography>
      </Box>

      {/* Mission Section */}
      <Container maxWidth="lg" sx={{ mb: 12 }}>
        <Grid container spacing={6} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ position: 'relative' }}>
              <Box 
                component="img" 
                src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=1000" 
                sx={{ width: '100%', borderRadius: 4, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                alt="Luxury Travel Experience"
              />
              <Box 
                sx={{ 
                  position: 'absolute', 
                  bottom: -30, 
                  right: -30, 
                  bgcolor: 'white', 
                  p: 4, 
                  borderRadius: 4,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  display: { xs: 'none', md: 'block' }
                }}
              >
                <Typography variant="h3" color="primary.main" fontWeight="bold">15+</Typography>
                <Typography variant="subtitle1" color="text.secondary">Years of Excellence</Typography>
              </Box>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ fontFamily: 'Inter' }}>
              Our Mission
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              We believe that travel should be transformative. Our mission is to curate seamless, personalized experiences that inspire and enrich the lives of our clients. 
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              We bypass the generic and the crowded, focusing instead on authenticity, exclusivity, and unparalleled comfort. Every itinerary is a masterpiece, meticulously designed around your unique desires.
            </Typography>
            
            <Grid container spacing={3} sx={{ mt: 2 }}>
              <Grid size={{ xs: 6 }}>
                <Typography variant="h4" color="secondary.main" fontWeight="bold">50+</Typography>
                <Typography variant="body2" color="text.secondary">Exclusive Destinations</Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="h4" color="secondary.main" fontWeight="bold">10k+</Typography>
                <Typography variant="body2" color="text.secondary">Happy Travelers</Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>

      {/* Team Section */}
      <Box sx={{ bgcolor: 'background.default', py: 12 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="overline" color="secondary.main" fontWeight="bold">OUR EXPERTS</Typography>
            <Typography variant="h3" component="h2" fontWeight="bold" sx={{ mt: 1, fontFamily: 'Inter' }}>
              Meet The Team
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {team.map((member, idx) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={idx} sx={{ textAlign: 'center' }}>
                <Avatar 
                  src={member.image} 
                  sx={{ width: 160, height: 160, mx: 'auto', mb: 3, border: '4px solid white', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }} 
                />
                <Typography variant="h6" fontWeight="bold">{member.name}</Typography>
                <Typography variant="body2" color="secondary.main" fontWeight="medium">{member.role}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default About;
