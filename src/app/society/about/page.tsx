'use client';

export const dynamic = 'force-dynamic';
import React from 'react';
import { Container, Typography, Box, Paper, Grid, Divider } from '@mui/material';
import { useLanguage } from '@/lib/i18n';

export default function AboutPage() {
  const { t } = useLanguage();
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, color: 'primary.main' }}>
          {t.about.title}
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 750, mx: 'auto' }}>
          {t.about.subtitle}
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={2} sx={{ p: 4, height: '100%', borderRadius: 2 }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
              {t.about.astronomy}
            </Typography>
            <Typography variant="body1" paragraph color="text.secondary">
              {t.about.astronomyText}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>{t.about.focus}:</strong> {t.about.astronomyFocus}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={2} sx={{ p: 4, height: '100%', borderRadius: 2 }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
              {t.about.health}
            </Typography>
            <Typography variant="body1" paragraph color="text.secondary">
              {t.about.healthText}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>{t.about.focus}:</strong> {t.about.healthFocus}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <Box sx={{ mt: 8, textAlign: 'center' }}>
        <Divider sx={{ mb: 4 }} />
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
          {t.about.community}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
          {t.about.communityText}
        </Typography>
      </Box>
    </Container>
  );
}