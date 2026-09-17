'use client';

export const dynamic = 'force-dynamic';
import React, { useState } from 'react';
import { Container, Typography, Box, Paper, TextField, Button, Alert } from '@mui/material';
import { useLanguage } from '@/lib/i18n';

export default function JoinPage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={2} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, textAlign: 'center' }}>
          {t.join.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 4 }}>
          {t.join.subtitle}
        </Typography>

        {submitted && (
          <Alert severity="success" sx={{ mb: 3 }}>
            {t.join.thanks}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField fullWidth label={t.join.name} margin="normal" required />
          <TextField fullWidth label={t.join.email} margin="normal" type="email" required />
          <TextField fullWidth label={t.join.institution} margin="normal" required placeholder={t.join.institutionPlaceholder} />
          <TextField fullWidth label={t.join.research} margin="normal" required placeholder={t.join.researchPlaceholder} />
          <TextField fullWidth multiline rows={3} label={t.join.message} margin="normal" />
          
          <Button fullWidth variant="contained" size="large" type="submit" sx={{ mt: 3, py: 1.2 }}>
            {t.join.submit}
          </Button>
        </form>
      </Paper>
    </Container>
  );
}