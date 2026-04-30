import { Card, CardMedia, CardContent, Typography, Box, Rating, Button, Chip, Divider } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import { Link } from 'react-router-dom';

const PackageCard = ({ pkg }) => {
  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        position: 'relative',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 40px -10px rgba(0,0,0,0.12)',
        }
      }}
    >
      {pkg.featured && (
        <Box 
          sx={{ 
            position: 'absolute', 
            top: 20, 
            left: -10, 
            bgcolor: 'secondary.main', 
            color: 'white',
            px: 2, 
            py: 0.5, 
            zIndex: 1,
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
            borderTopRightRadius: '4px',
            borderBottomRightRadius: '4px',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -10,
              left: 0,
              borderTop: '10px solid #a38229',
              borderLeft: '10px solid transparent',
            }
          }}
        >
          <Typography variant="caption" fontWeight="bold">FEATURED</Typography>
        </Box>
      )}

      <CardMedia
        component="img"
        height="240"
        image={pkg.image}
        alt={pkg.title}
        sx={{ objectFit: 'cover' }}
      />
      
      <CardContent sx={{ flexGrow: 1, p: 3, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
            <AccessTimeIcon sx={{ fontSize: 16, mr: 0.5 }} />
            <Typography variant="caption">{pkg.duration}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Rating value={pkg.rating} precision={0.1} readOnly size="small" />
            <Typography variant="caption" sx={{ ml: 0.5 }}>({pkg.reviews})</Typography>
          </Box>
        </Box>

        <Typography gutterBottom variant="h5" component="h2" sx={{ fontWeight: 700, mt: 1 }}>
          {pkg.title}
        </Typography>
        
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
          {pkg.destinations.map((dest, index) => (
            <Chip key={index} label={dest} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
          ))}
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>Includes:</Typography>
          <Grid container spacing={1}>
            {pkg.inclusions.slice(0, 4).map((item, index) => (
              <Grid size={{ xs: 12, sm: 6 }} key={index}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <CheckCircleOutlinedIcon sx={{ fontSize: 16, color: 'success.main', mr: 1 }} />
                  <Typography variant="caption" color="text.secondary" noWrap sx={{ fontSize: '0.8rem' }}>{item}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box 
          sx={{ 
            mt: 'auto', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: { xs: 'flex-start', sm: 'flex-end' },
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 0 }
          }}
        >
          <Box>
            <Typography variant="caption" color="text.secondary">Starting from</Typography>
            <Typography variant="h5" color="primary.main" fontWeight="bold">{pkg.price}</Typography>
          </Box>
          <Button 
            variant="contained" 
            color="primary" 
            component={Link} 
            to={`/contact?package=${pkg.id}`}
            sx={{ px: 3, py: 1, borderRadius: '50px', width: { xs: '100%', sm: 'auto' } }}
          >
            Book Now
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

// We need to import Grid locally
import { Grid } from '@mui/material';

export default PackageCard;
