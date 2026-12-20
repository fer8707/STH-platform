'use client';

export const dynamic = 'force-dynamic';
import React from 'react';
import { Box, Typography, Button, Container, Paper, Card, CardContent, Grid } from '@mui/material';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { JOURNAL_URL, JOURNAL_LOGIN_URL } from '@/lib/journal';

export default function HomePage() {
  const { t } = useLanguage();
  const upcomingEvents = [
    {
      id: 1,
      title: t.home.annual,
      date: 'October 21-23, 2026',
      location: 'UAM Azcapotzalco / Hybrid',
      description: t.home.annualText,
    },
    {
      id: 2,
      title: t.home.colloquium,
      date: 'November 14, 2026',
      location: 'Online Session',
      description: t.home.colloquiumText,
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Hero Section */}
      <Box sx={{ bgcolor: 'white', py: { xs: 8, md: 12 }, borderBottom: '1px solid #e0e0e0', textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography component="h1" variant="h2" sx={{ fontWeight: 800, color: 'primary.main', mb: 2 }}>
            STHAC
          </Typography>
          <Typography variant="h5" color="text.secondary" paragraph sx={{ maxWidth: 700, mx: 'auto', mb: 4 }}>
            {t.home.tagline}
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Link href="/society/about" passHref style={{ textDecoration: 'none' }}>
              <Button variant="contained" size="large" sx={{ px: 4, py: 1.2 }}>
                {t.home.discover}
              </Button>
            </Link>
            <a href={JOURNAL_URL} style={{ textDecoration: 'none' }}>
              <Button variant="outlined" size="large" sx={{ px: 4, py: 1.2 }}>
                {t.home.journal}
              </Button>
            </a>
          </Box>
        </Container>
      </Box>

      {/* Mission & Vision Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
          {t.home.pillars}
        </Typography>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={1} sx={{ p: 4, height: '100%', borderRadius: 2 }}>
              <Typography variant="h5" gutterBottom color="primary.main" sx={{ fontWeight: 600 }}>
                {t.home.mission}
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                {t.home.missionText}
              </Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={1} sx={{ p: 4, height: '100%', borderRadius: 2 }}>
              <Typography variant="h5" gutterBottom color="primary.main" sx={{ fontWeight: 600 }}>
                {t.home.vision}
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                {t.home.visionText}
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Events Section */}
      <Box sx={{ bgcolor: 'white', py: 8, borderTop: '1px solid #e0e0e0', borderBottom: '1px solid #e0e0e0' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 700, mb: 5 }}>
            {t.home.events}
          </Typography>
          <Grid container spacing={4}>
            {upcomingEvents.map((event) => (
              <Grid key={event.id} size={{ xs: 12, md: 6 }}>
                <Card elevation={2} sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderRadius: 2 }}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
                      {event.date}
                    </Typography>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mt: 1 }}>
                      {event.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {t.home.venue}: {event.location}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {event.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Call to Action: Submissions */}
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
          {t.home.call}
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
          {t.home.callText}
        </Typography>
        <a href={JOURNAL_LOGIN_URL} style={{ textDecoration: 'none' }}>
          <Button variant="contained" size="large" color="primary" sx={{ px: 5, py: 1.5 }}>
            {t.home.submit}
          </Button>
        </a>
      </Container>
    </Box>
  );
}