'use client';
import React, { useState, useEffect } from 'react';
import { Box, TextField, Button, Typography, Paper, Alert, Container, CircularProgress } from '@mui/material';
import { auth, db } from '@/lib/firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

export default function SignInPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userDoc = await getDoc(doc(db, "users", user.uid));
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
        const role = userData.role;

        if (role === 'admin') {
          router.push('/adminInternal/paperReviews');
        } else {
          router.push('/dashboard/myPapers');
        }
      } else {
        setError(t.signIn.missingProfile);
      }
    } catch (err: any) {
      setError(t.signIn.invalid);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h5" align="center" gutterBottom sx={{ fontWeight: 600 }}>
          {t.signIn.title}
        </Typography>
        <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 3 }}>
          {t.signIn.subtitle}
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <form onSubmit={handleSignIn}>
          <TextField
            fullWidth
            label={t.signIn.email}
            margin="normal"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            fullWidth
            label={t.signIn.password}
            margin="normal"
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            fullWidth
            variant="contained"
            type="submit"
            disabled={loading}
            sx={{ mt: 3, py: 1.2, fontWeight: 600 }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : t.signIn.submit}
          </Button>
        </form>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2">
            {t.signIn.noAccount}{' '}
            <Link href="/society/join" style={{ color: '#1976d2', textDecoration: 'none', fontWeight: 600 }}>
              {t.signIn.register}
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}