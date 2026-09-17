'use client';
import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  Box,
  CircularProgress
} from '@mui/material';
import { db, auth } from '@/lib/firebaseConfig';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import { useLanguage } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

interface SubmissionItem {
  id: string;
  title: string;
  authorName?: string;
  fileUrl?: string;
  status: 'pending' | 'under_review' | 'accepted' | 'rejected';
  submittedAt?: any;
}

export default function PaperReviewsPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [submissions, setSubmissions] = useState<SubmissionItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);

    const loadSubmissions = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'submissions'));
        const papers = querySnapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as SubmissionItem[];
        setSubmissions(papers);
      } catch (error) {
        console.error('Error fetching submissions:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSubmissions();
  }, []);

  const handleStatusChange = async (id: string, newStatus: SubmissionItem['status']) => {
    try {
      await updateDoc(doc(db, 'submissions', id), { status: newStatus });
      setSubmissions((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
      );
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const getStatusLabel = (status: SubmissionItem['status']) => {
    const labels = {
      pending: t.papers.pending,
      under_review: t.papers.underReview,
      accepted: t.papers.accepted,
      rejected: t.papers.rejected,
    };

    return labels[status];
  };

  if (!mounted) {
    return null;
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
        {t.admin.title}
      </Typography>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2, mt: 3 }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>{t.admin.article}</strong></TableCell>
                <TableCell><strong>{t.admin.author}</strong></TableCell>
                <TableCell><strong>{t.admin.status}</strong></TableCell>
                <TableCell><strong>{t.admin.document}</strong></TableCell>
                <TableCell align="right"><strong>{t.admin.actions}</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {submissions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">{t.admin.empty}</TableCell>
                </TableRow>
              ) : (
                submissions.map((paper) => (
                  <TableRow key={paper.id} hover>
                    <TableCell sx={{ fontWeight: 500 }}>{paper.title}</TableCell>
                    <TableCell>{paper.authorName || 'N/A'}</TableCell>
                    <TableCell>
                      <Chip
                        label={getStatusLabel(paper.status)}
                        color={paper.status === 'accepted' ? 'success' : paper.status === 'rejected' ? 'error' : 'warning'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {paper.fileUrl ? (
                        <Button href={paper.fileUrl} target="_blank" size="small" variant="text">
                          {t.admin.view}
                        </Button>
                      ) : (
                        t.admin.noFile
                      )}
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        color="success"
                        onClick={() => handleStatusChange(paper.id, 'accepted')}
                        sx={{ mr: 1 }}
                      >
                        {t.admin.accept}
                      </Button>
                      <Button
                        size="small"
                        color="error"
                        onClick={() => handleStatusChange(paper.id, 'rejected')}
                      >
                        {t.admin.reject}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}