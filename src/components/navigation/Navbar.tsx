'use client';

export const dynamic = 'force-dynamic';
import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container, ToggleButton, ToggleButtonGroup, Tooltip, IconButton, Drawer, List, ListItem, ListItemButton, ListItemText, Divider } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Language, useLanguage } from '@/lib/i18n';
import { JOURNAL_URL, JOURNAL_LOGIN_URL } from '@/lib/journal';

export default function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Helper to determine if a link is active
  const isActive = (path: string) => pathname === path;

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navItems: { label: string; path: string; external?: boolean }[] = [
  { label: t.nav.about, path: '/society/about' },
  { label: t.nav.events, path: '/society/events' },
  { label: t.nav.journals, path: JOURNAL_URL, external: true },
  { label: t.nav.join, path: '/society/join' },
  { label: t.nav.submit, path: JOURNAL_LOGIN_URL, external: true },
];

  return (
    <AppBar position="static" elevation={0} sx={{ borderBottom: '1px solid #e0e0e0', bgcolor: 'white', color: 'text.primary' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <IconButton
            color="inherit"
            aria-label="Open navigation menu"
            onClick={() => setMobileMenuOpen(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' }, mr: 1 }}
          >
            <MenuIcon />
          </IconButton>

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
                component={item.external ? 'a' : Link}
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
              component="a" 
              href={JOURNAL_LOGIN_URL}
              sx={{ borderRadius: 2 }}
            >
              {t.nav.signIn}
            </Button>
          </Box>
        </Toolbar>
      </Container>

      <Drawer anchor="left" open={mobileMenuOpen} onClose={closeMobileMenu}>
        <Box sx={{ width: 280 }} role="presentation">
          <Box sx={{ px: 2, py: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
              STHAC
            </Typography>
          </Box>
          <Divider />
          <List>
            {navItems.map((item) => (
              <ListItem key={item.path} disablePadding>
                <ListItemButton
                  component={item.external ? 'a' : Link}
                  href={item.path}
                  selected={isActive(item.path)}
                  onClick={closeMobileMenu}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 2 }}>
            <Typography variant="body2" color="text.secondary">{t.language}</Typography>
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
          </Box>
          <Box sx={{ px: 2, pb: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              component="a"
              href={JOURNAL_LOGIN_URL}
              onClick={closeMobileMenu}
            >
              {t.nav.signIn}
            </Button>
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  );
}