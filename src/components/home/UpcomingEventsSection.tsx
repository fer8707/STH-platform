'use client';

export const dynamic = 'force-dynamic';
import React from 'react';
import { Box, Typography, Container, Card, CardContent, Button } from '@mui/material';
import { Grid } from '@mui/material';
import Link from 'next/link';

export default function UpcomingEventsSection() {
  const events = [
    {
      id: 1,
      title: 'International Congress on Health Tech 2026',
      date: 'October 15-17, 2026',
      location: 'UAM Azcapotzalco, Mexico City',
      description: 'Explore the latest advancements in medical technology and AI applications in healthcare.',
    },
    {
      id: 2,
      title: 'Astronomy & Society Colloquium',
      date: 'November 22, 2026',
      location: 'Online',
      description: 'A discussion on the social and cultural impact of space exploration.',
    },
  ];

  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="md">
        <Typography variant="h4" align="center" gutterBottom>
          Upcoming Events
        </Typography>
        <Grid container spacing={4} sx={{ mt: 3 }}>
          {events.map((event) => (
            <Grid key={event.id} size={{ xs: 12, md: 6 }}>
              <Card elevation={3}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>{event.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {event.date} | {event.location}
                  </Typography>
                  <Typography variant="body1">{event.description}</Typography>
                  <Button size="small" variant="text" sx={{ mt: 2 }} component={Link} href="/society/events">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}