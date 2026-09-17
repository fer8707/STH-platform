'use client';

export const dynamic = 'force-dynamic';
import React from 'react';
import { Container, Typography, Card, CardContent, Button, Grid } from '@mui/material';
import { useLanguage } from '@/lib/i18n';

export default function EventsPage() {
  const { t } = useLanguage();
  const eventsList = [
    {
      title: t.eventsPage.healthTitle,
      date: 'October 15-17, 2026',
      location: 'UAM Azcapotzalco / Hybrid',
      description: t.eventsPage.healthText
    },
    {
      title: t.eventsPage.astronomyTitle,
      date: 'November 22, 2026',
      location: 'Online Platform',
      description: t.eventsPage.astronomyText
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, color: 'primary.main' }}>
        {t.eventsPage.title}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 5 }}>
        {t.eventsPage.subtitle}
      </Typography>

      <Grid container spacing={4}>
        {eventsList.map((event, index) => (
          <Grid key={index} size={{ xs: 12, md: 6 }}>
            <Card elevation={2} sx={{ height: '100%', borderRadius: 2 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
                  {event.date}
                </Typography>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mt: 1 }}>
                  {event.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {t.eventsPage.location}: {event.location}
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  {event.description}
                </Typography>
                <Button variant="outlined" size="small">
                  {t.eventsPage.details}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}