import { Box, Container, Typography, Grid, Button, TextField } from '@mui/material';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import DestinationCard from '../components/DestinationCard';
import PackageCard from '../components/PackageCard';
import TestimonialCard from '../components/TestimonialCard';
import { destinations } from '../data/destinations';
import { packages } from '../data/packages';

import PublicIcon from '@mui/icons-material/Public';
import SecurityIcon from '@mui/icons-material/Security';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Luxury Traveler",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=1",
    content: "The attention to detail on our Amalfi Coast trip was incredible. Every hotel, transfer, and tour was perfectly orchestrated. Highly recommended!"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Adventure Seeker",
    rating: 4.5,
    avatar: "https://i.pravatar.cc/150?img=11",
    content: "Luxury crafted an itinerary for Japan that hit all the major sights while still finding unique, off-the-beaten-path experiences."
  },
  {
    id: 3,
    name: "Emma Thompson",
    role: "Honeymooner",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=5",
    content: "Our Bali retreat was pure magic. The private villa they selected exceeded all expectations. We'll definitely book with them again."
  }
];

const features = [
  {
    icon: <PublicIcon sx={{ fontSize: 40, color: 'secondary.main' }} />,
    title: "Global Expertise",
    desc: "Our travel designers have firsthand knowledge of exclusive destinations worldwide."
  },
  {
    icon: <StarBorderIcon sx={{ fontSize: 40, color: 'secondary.main' }} />,
    title: "Curated Experiences",
    desc: "We handpick every hotel, tour, and activity to ensure exceptional quality."
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 40, color: 'secondary.main' }} />,
    title: "Secure Booking",
    desc: "Enjoy peace of mind with our flexible cancellation policies and secure payment."
  },
  {
    icon: <SupportAgentIcon sx={{ fontSize: 40, color: 'secondary.main' }} />,
    title: "24/7 Concierge",
    desc: "Dedicated support team available around the clock during your entire journey."
  }
];

const Home = () => {
  return (
    <Box>
      <HeroSection />

      {/* Featured Destinations */}
      <Box sx={{ py: 12, bgcolor: 'background.default' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="overline" color="secondary.main" fontWeight="bold">TOP LOCATIONS</Typography>
            <Typography variant="h3" component="h2" fontWeight="bold" sx={{ mt: 1, fontFamily: 'Inter' }}>
              Featured Destinations
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {destinations.slice(0, 3).map(dest => (
              <Grid size={{ xs: 12, md: 4 }} key={dest.id}>
                <DestinationCard destination={dest} />
              </Grid>
            ))}
          </Grid>
          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Button variant="outlined" component={Link} to="/destinations" size="large" sx={{ borderRadius: '50px', px: 4 }}>
              View All Destinations
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Why Choose Us */}
      <Box sx={{ py: 10, bgcolor: 'white' }}>
        <Container maxWidth="xl">
          <Grid container spacing={6} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography variant="overline" color="secondary.main" fontWeight="bold">WHY LUXURY</Typography>
              <Typography variant="h3" component="h2" fontWeight="bold" sx={{ mt: 1, mb: 3, fontFamily: 'Inter' }}>
                Redefining Luxury Travel
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                We don't just book trips; we design extraordinary journeys. Our meticulous approach ensures that every aspect of your travel is flawlessly executed, allowing you to immerse yourself fully in the experience.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                From private jet charters to exclusive access at world-renowned sites, we open doors that others simply cannot.
              </Typography>
              <Button variant="contained" color="primary" component={Link} to="/about" sx={{ mt: 2, borderRadius: '50px', px: 4, py: 1.5 }}>
                Discover Our Story
              </Button>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Grid container spacing={4}>
                {features.map((feature, idx) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={idx}>
                    <Box sx={{ p: 3, borderRadius: 4, bgcolor: 'background.default', height: '100%', transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-5px)' } }}>
                      {feature.icon}
                      <Typography variant="h6" fontWeight="bold" sx={{ mt: 2, mb: 1 }}>{feature.title}</Typography>
                      <Typography variant="body2" color="text.secondary">{feature.desc}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Popular Packages */}
      <Box sx={{ py: 12, bgcolor: 'background.default' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="overline" color="secondary.main" fontWeight="bold">CURATED ITINERARIES</Typography>
            <Typography variant="h3" component="h2" fontWeight="bold" sx={{ mt: 1, fontFamily: 'Inter' }}>
              Popular Packages
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {packages.slice(0, 3).map(pkg => (
              <Grid size={{ xs: 12, md: 4 }} key={pkg.id}>
                <PackageCard pkg={pkg} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Testimonials */}
      <Box sx={{ py: 12, bgcolor: 'primary.main', color: 'white' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="overline" color="secondary.main" fontWeight="bold">CLIENT REVIEWS</Typography>
            <Typography variant="h3" component="h2" fontWeight="bold" sx={{ mt: 1, fontFamily: 'Inter' }}>
              What Our Travelers Say
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {testimonials.map(testimonial => (
              <Grid size={{ xs: 12, md: 4 }} key={testimonial.id}>
                <TestimonialCard {...testimonial} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Newsletter */}
      <Box sx={{ py: 12, bgcolor: 'white' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Join the Explorer's Club
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Subscribe to our newsletter for exclusive travel insights, destination guides, and early access to our curated packages.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexDirection: { xs: 'column', sm: 'row' } }}>
            <TextField 
              variant="outlined" 
              placeholder="Your email address" 
              sx={{ width: { xs: '100%', sm: '400px' } }}
              slotProps={{ input: { sx: { borderRadius: '50px' } } }}
            />
            <Button variant="contained" color="secondary" size="large" sx={{ borderRadius: '50px', px: 4, color: 'white' }}>
              Subscribe
            </Button>
          </Box>
        </Container>
      </Box>

    </Box>
  );
};

export default Home;
