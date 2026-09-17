'use client';

export const dynamic = 'force-dynamic';
import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <Box sx={{ bgcolor: 'background.paper', pt: 8, pb: 6, textAlign: 'center' }}>
      <Container maxWidth="sm">
        <Typography component="h1" variant="h2" align="center" color="text.primary" gutterBottom>
          STHAC
        </Typography>
        <Typography variant="h5" align="center" color="text.secondary" paragraph>
          Science, Technology and Humanities Association. Advancing knowledge in Health and Astronomy.
        </Typography>
        <Box sx={{ pt: 4 }}>
          {/* Change: Use Link directly or with 'passHref' and legacy behavior for MUI */}
          <Button 
            variant="contained" 
            size="large" 
            component={Link} 
            href="/society/join"
          >
            Join Our Community
          </Button>
        </Box>
      </Container>
    </Box>
  );
}