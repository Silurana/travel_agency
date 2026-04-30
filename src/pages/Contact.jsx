import { useState } from 'react';
import { Box, Container, Typography, Grid, TextField, Button, Snackbar, Alert, Divider } from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setOpenSnackbar(true);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') return;
    setOpenSnackbar(false);
  };

  return (
    <Box sx={{ pt: 15, pb: 12, bgcolor: 'background.default', minHeight: '100vh' }}>
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="overline" color="secondary.main" sx={{ letterSpacing: '0.15em', fontWeight: 600 }}>
            CONNECT
          </Typography>
          <Typography variant="h2" component="h1" fontWeight="300" sx={{ mt: 2, mb: 3, fontFamily: 'Inter', letterSpacing: '-0.02em' }}>
            How can we help?
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', fontWeight: 300, fontSize: '1.1rem' }}>
            Whether you have a question about our exclusive packages or need assistance crafting a bespoke itinerary, our concierge team is at your service.
          </Typography>
        </Box>

        {/* Minimalist Contact Info */}
        <Grid container spacing={4} sx={{ mb: 10 }}>
          <Grid size={{ xs: 12, sm: 4 }} sx={{ textAlign: 'center' }}>
            <PhoneOutlinedIcon sx={{ fontSize: 32, color: 'primary.main', mb: 2, opacity: 0.8 }} />
            <Typography variant="subtitle2" fontWeight="600" gutterBottom>Call Us</Typography>
            <Typography variant="body2" color="text.secondary">+1 (800) 123-4567</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }} sx={{ textAlign: 'center' }}>
            <EmailOutlinedIcon sx={{ fontSize: 32, color: 'primary.main', mb: 2, opacity: 0.8 }} />
            <Typography variant="subtitle2" fontWeight="600" gutterBottom>Email Us</Typography>
            <Typography variant="body2" color="text.secondary">concierge@lumieretravel.com</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }} sx={{ textAlign: 'center' }}>
            <LocationOnOutlinedIcon sx={{ fontSize: 32, color: 'primary.main', mb: 2, opacity: 0.8 }} />
            <Typography variant="subtitle2" fontWeight="600" gutterBottom>Visit Us</Typography>
            <Typography variant="body2" color="text.secondary">123 Luxury Avenue, NY</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ mb: 10, opacity: 0.5 }} />

        {/* Minimalist Contact Form */}
        <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 700, mx: 'auto' }}>
          <Grid container spacing={5}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField 
                fullWidth 
                label="Full Name" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required 
                variant="standard"
                slotProps={{ input: { sx: { pb: 1 } } }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField 
                fullWidth 
                label="Email Address" 
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required 
                variant="standard"
                slotProps={{ input: { sx: { pb: 1 } } }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField 
                fullWidth 
                label="Phone Number" 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                variant="standard"
                slotProps={{ input: { sx: { pb: 1 } } }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField 
                fullWidth 
                label="Subject" 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required 
                variant="standard"
                slotProps={{ input: { sx: { pb: 1 } } }}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField 
                fullWidth 
                label="Your Message" 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required 
                multiline 
                rows={4}
                variant="standard"
                slotProps={{ input: { sx: { pb: 1 } } }}
              />
            </Grid>
            <Grid size={{ xs: 12 }} sx={{ textAlign: 'center', mt: 4 }}>
              <Button 
                type="submit" 
                variant="contained" 
                color="primary" 
                size="large"
                disableElevation
                sx={{ 
                  py: 1.5, 
                  px: 6, 
                  borderRadius: 0, 
                  color: 'white', 
                  letterSpacing: '0.1em',
                  transition: 'all 0.3s',
                  '&:hover': {
                    bgcolor: 'secondary.main'
                  }
                }}
              >
                SEND MESSAGE
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Container>

      <Snackbar 
        open={openSnackbar} 
        autoHideDuration={6000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity="success" 
          sx={{ width: '100%', borderRadius: 0, bgcolor: 'primary.main', color: 'white' }}
        >
          Message sent successfully. Our concierge will contact you shortly.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Contact;
