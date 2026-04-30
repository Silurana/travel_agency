import { Card, CardMedia, CardContent, Typography, Box, Rating, IconButton } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const DestinationCard = ({ destination }) => {
  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)',
          '& .card-image': {
            transform: 'scale(1.05)',
          }
        }
      }}
    >
      <Box sx={{ position: 'relative', overflow: 'hidden', paddingTop: '65%' }}>
        <CardMedia
          className="card-image"
          image={destination.image}
          title={destination.title}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            transition: 'transform 0.5s ease',
          }}
        />
        <Box 
          sx={{ 
            position: 'absolute', 
            top: 16, 
            left: 16, 
            bgcolor: 'rgba(255,255,255,0.9)', 
            px: 1.5, 
            py: 0.5, 
            borderRadius: '20px',
            backdropFilter: 'blur(4px)'
          }}
        >
          <Typography variant="caption" fontWeight="bold" color="primary.main">
            {destination.category}
          </Typography>
        </Box>
        <IconButton 
          sx={{ 
            position: 'absolute', 
            top: 12, 
            right: 12, 
            bgcolor: 'rgba(255,255,255,0.5)',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.9)', color: 'secondary.main' }
          }}
          size="small"
        >
          <FavoriteBorderIcon fontSize="small" />
        </IconButton>
      </Box>
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography gutterBottom variant="h6" component="h2" sx={{ fontWeight: 600, fontFamily: 'Inter' }}>
            {destination.title}
          </Typography>
          <Typography variant="h6" color="secondary.main" fontWeight="bold">
            {destination.price}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Rating value={destination.rating} precision={0.1} readOnly size="small" />
          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
            ({destination.rating})
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {destination.description}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', mt: 'auto' }}>
          <LocationOnIcon sx={{ fontSize: 16, mr: 0.5 }} />
          <Typography variant="caption">
            Explore Location
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default DestinationCard;
