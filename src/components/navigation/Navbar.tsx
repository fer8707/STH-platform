'use client';

export const dynamic = 'force-dynamic';
import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container, ToggleButton, ToggleButtonGroup, Tooltip } from '@mui/material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Language, useLanguage } from '@/lib/i18n';

export default function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  // Helper to determine if a link is active
  const isActive = (path: string) => pathname === path;

  const navItems = [
  { label: t.nav.about, path: '/society/about' },
  { label: t.nav.events, path: '/society/events' },
  { label: t.nav.journals, path: '/journals/search' },
  { label: t.nav.join, path: '/society/join' },
  { label: t.nav.submit, path: '/dashboard/myPapers' },
];

  return (
    <AppBar position="static" elevation={0} sx={{ borderBottom: '1px solid #e0e0e0', bgcolor: 'white', color: 'text.primary' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Typography
            variant="h6"
            noWrap
            component={Link}
            href="/"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontWeight: 700,
              color: 'primary.main',
              textDecoration: 'none',
            }}
          >
            STHAC
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 2, ml: 4 }}>
            {navItems.map((item) => (
              <Button
                key={item.label}
                component={Link}
                href={item.path}
                sx={{ 
                  color: isActive(item.path) ? 'primary.main' : 'text.secondary',
                  fontWeight: isActive(item.path) ? 600 : 400
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          <Box sx={{ flexGrow: 0, display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 } }}>
            <Tooltip title={t.language}>
              <ToggleButtonGroup
                exclusive
                size="small"
                value={language}
                onChange={(_, nextLanguage: Language | null) => {
                  if (nextLanguage) setLanguage(nextLanguage);
                }}
                aria-label={t.language}
              >
                <ToggleButton value="es" aria-label="Español">ES</ToggleButton>
                <ToggleButton value="en" aria-label="English">EN</ToggleButton>
              </ToggleButtonGroup>
            </Tooltip>
            <Button 
              variant="outlined" 
              component={Link} 
              href="/dashboard/signIn"
              sx={{ borderRadius: 2 }}
            >
              {t.nav.signIn}
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}