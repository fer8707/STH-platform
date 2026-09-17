'use client';

export const dynamic = 'force-dynamic';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ReactNode, useMemo } from 'react';

export default function ThemeRegistry({ children }: { children: ReactNode }) {
  // Use useMemo to prevent unnecessary re-renders of the theme object
  const theme = useMemo(() => 
    createTheme({
      palette: {
        mode: 'light',
        primary: {
          main: '#1976d2', // Professional Blue
        },
        secondary: {
          main: '#9c27b0',
        },
        background: {
          default: '#f4f6f8',
        },
      },
      typography: {
        fontFamily: 'Arial, sans-serif',
      },
    }), 
  []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}