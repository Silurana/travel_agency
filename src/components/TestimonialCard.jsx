import { Card, CardContent, Typography, Box, Avatar, Rating } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

const TestimonialCard = ({ name, role, content, rating, avatar }) => {
  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        borderRadius: 4,
        position: 'relative',
        overflow: 'visible',
        mt: 4, // Leave space for avatar
        p: 2,
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
          transform: 'translateY(-5px)'
        }
      }}
    >
      <Box sx={{ position: 'absolute', top: -30, left: 32 }}>
        <Avatar 
          src={avatar} 
          alt={name} 
          sx={{ 
            width: 70, 
            height: 70, 
            border: '4px solid white',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
          }} 
        />
      </Box>
      <FormatQuoteIcon 
        sx={{ 
          position: 'absolute', 
          top: 16, 
          right: 24, 
          fontSize: 60, 
          color: 'rgba(205,164,52,0.15)' 
        }} 
      />
      
      <CardContent sx={{ pt: 6, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Rating value={rating} precision={0.5} readOnly size="small" sx={{ mb: 2 }} />
        
        <Typography 
          variant="body1" 
          color="text.secondary" 
          sx={{ 
            fontStyle: 'italic', 
            mb: 3, 
            flexGrow: 1,
            lineHeight: 1.7 
          }}
        >
          "{content}"
        </Typography>

        <Box>
          <Typography variant="subtitle1" fontWeight="bold" color="primary.main">
            {name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {role}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TestimonialCard;
