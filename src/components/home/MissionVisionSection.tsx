'use client';

export const dynamic = 'force-dynamic';
import React from 'react';
import { Grid } from '@mui/material';
import { Box, Typography, Container, Paper } from '@mui/material';

export default function MissionVisionSection() {
  return (
    <Box sx={{ py: 8, bgcolor: 'background.default' }}>
      <Container maxWidth="md">
        <Typography variant="h4" align="center" gutterBottom>
          Our Vision and Mission
        </Typography>
        <Grid container spacing={4} sx={{ mt: 3 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom>Mission</Typography>
              <Typography>
                To foster interdisciplinary research between science, technology, and humanities, with a focus on health and astronomical applications.
              </Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom>Vision</Typography>
              <Typography>
                To be a leading association recognized for its innovative contributions to scientific understanding and technological development.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}