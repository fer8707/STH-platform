'use client';

export const dynamic = 'force-dynamic';
import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { useLanguage } from '@/lib/i18n';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <Box component="footer" sx={{ bgcolor: 'white', py: 4, mt: 'auto', borderTop: '1px solid #e0e0e0' }}>
      <Container maxWidth="lg">
        <Typography variant="body2" color="text.secondary" align="center">
          © {new Date().getFullYear()} STHAC - Science, Technology and Humanities Association. {t.footer.rights}
        </Typography>
        <Typography variant="caption" color="text.secondary" align="center" display="block" sx={{ mt: 1 }}>
          {t.footer.description}
        </Typography>
      </Container>
    </Box>
  );
}