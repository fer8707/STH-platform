'use client';

export const dynamic = 'force-dynamic';
import React, { useState } from 'react';
import { Box, Typography, Container, Paper, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material';
import { useLanguage } from '@/lib/i18n';

export default function JournalSearchPage() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  // Sample articles displayable immediately
  const mockArticles = [
    {
      id: 'ART-001',
      title: t.journals.articleOne,
      authors: t.journals.authorsOne,
      volume: 'VOL-2026-01',
      date: '2026-02-15',
    },
    {
      id: 'ART-002',
      title: t.journals.articleTwo,
      authors: t.journals.authorsTwo,
      volume: 'VOL-2026-01',
      date: '2026-03-01',
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, color: 'primary.main' }}>
        {t.journals.title}
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
        {t.journals.subtitle}
      </Typography>

      <Paper sx={{ p: 3, mb: 5, display: 'flex', gap: 2, alignItems: 'center' }}>
        <TextField
          fullWidth
          label={t.journals.searchLabel}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          size="medium"
        />
        <Button variant="contained" size="large" sx={{ px: 4, height: 56 }}>
          {t.journals.search}
        </Button>
      </Paper>

      <TableContainer component={Paper} elevation={1} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ bgcolor: '#f5f5f5' }}>
            <TableRow>
              <TableCell><strong>{t.journals.volume}</strong></TableCell>
              <TableCell><strong>{t.journals.article}</strong></TableCell>
              <TableCell><strong>{t.journals.authors}</strong></TableCell>
              <TableCell><strong>{t.journals.date}</strong></TableCell>
              <TableCell align="right"><strong>{t.journals.access}</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockArticles.map((article) => (
              <TableRow key={article.id} hover>
                <TableCell>
                  <Chip label={article.volume} size="small" color="primary" variant="outlined" />
                </TableCell>
                <TableCell sx={{ fontWeight: 500 }}>{article.title}</TableCell>
                <TableCell color="text.secondary">{article.authors}</TableCell>
                <TableCell>{article.date}</TableCell>
                <TableCell align="right">
                  <Button size="small" variant="text">{t.journals.download}</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}