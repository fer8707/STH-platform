'use client';

export const dynamic = 'force-dynamic';
import React, { useState, useEffect } from 'react';
import { Box, TextField, Button, Typography, Alert, CircularProgress } from '@mui/material';
import { auth, db, storage } from '@/lib/firebaseConfig';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useLanguage } from '@/lib/i18n';

export default function SubmitPaperForm() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [title, setTitle] = useState('');
  const [abstractText, setAbstractText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) {
      setMessage({ type: 'error', text: t.submit.signedIn });
      return;
    }
    if (!file) {
      setMessage({ type: 'error', text: t.submit.attach });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const fileRef = ref(storage, `submissions/${auth.currentUser.uid}/${Date.now()}_${file.name}`);
      const uploadResult = await uploadBytes(fileRef, file);
      const downloadUrl = await getDownloadURL(uploadResult.ref);

      await addDoc(collection(db, 'submissions'), {
        title,
        abstract: abstractText,
        fileUrl: downloadUrl,
        authorId: auth.currentUser.uid,
        status: 'pending',
        submittedAt: serverTimestamp(),
      });

      setMessage({ type: 'success', text: t.submit.success });
      setTitle('');
      setAbstractText('');
      setFile(null);
    } catch (err: any) {
      console.error(err);
      setMessage({ type: 'error', text: t.submit.failure });
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
      {message && <Alert severity={message.type} sx={{ mb: 2 }}>{message.text}</Alert>}

      <TextField
        fullWidth
        label={t.submit.title}
        margin="normal"
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <TextField
        fullWidth
        multiline
        rows={4}
        label={t.submit.abstract}
        margin="normal"
        required
        value={abstractText}
        onChange={(e) => setAbstractText(e.target.value)}
      />

      <Box sx={{ my: 2 }}>
        <Button variant="outlined" component="label">
          {t.submit.upload}
          <input
            type="file"
            hidden
            accept="application/pdf"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setFile(e.target.files[0]);
              }
            }}
          />
        </Button>
        {file && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            {t.submit.selected}: {file.name}
          </Typography>
        )}
      </Box>

      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={loading}
        sx={{ mt: 1 }}
      >
        {loading ? <CircularProgress size={24} color="inherit" /> : t.submit.submit}
      </Button>
    </Box>
  );
}