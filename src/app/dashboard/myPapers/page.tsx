'use client';
import React, { useEffect, useState } from 'react';
import { 
  Box, Typography, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Chip, Divider, Container, CircularProgress 
} from '@mui/material';
import { db, auth } from '@/lib/firebaseConfig';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import SubmitPaperForm from '@/components/submissions/SubmitPaperForm';
import { useLanguage } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

interface UserSubmission {
  id: string;
  title: string;
  status: 'pending' | 'under_review' | 'accepted' | 'rejected';
  submittedAt: any;
}

export default function MyPapersPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [mySubmissions, setMySubmissions] = useState<UserSubmission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const q = query(
          collection(db, "submissions"),
          where("authorId", "==", user.uid),
          orderBy("submittedAt", "desc")
        );

        const querySnapshot = await getDocs(q);
        const papers = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as UserSubmission[];
        
        setMySubmissions(papers);
      } catch (err) {
        console.error("Error fetching author submissions:", err);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  if (!mounted) {
    return null;
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'success';
      case 'rejected': return 'error';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  const getStatusLabel = (status: UserSubmission['status']) => {
    const labels = {
      pending: t.papers.pending,
      under_review: t.papers.underReview,
      accepted: t.papers.accepted,
      rejected: t.papers.rejected,
    };

    return labels[status];
  };

  return (
    <Container maxWidth="lg" sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
        {t.papers.dashboard}
      </Typography>
      
      {/* 1. Form Section */}
      <Paper sx={{ p: 3, mb: 4, borderRadius: 2 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          {t.papers.new}
        </Typography>
        <SubmitPaperForm /> 
      </Paper>

      <Divider sx={{ my: 4 }} />

      {/* 2. History Section */}
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
        {t.papers.history}
      </Typography>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper} elevation={1} sx={{ borderRadius: 2 }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>{t.papers.title}</strong></TableCell>
                <TableCell><strong>{t.papers.date}</strong></TableCell>
                <TableCell><strong>{t.papers.status}</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mySubmissions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} align="center">{t.papers.empty}</TableCell>
                </TableRow>
              ) : (
                mySubmissions.map((paper) => (
                  <TableRow key={paper.id}>
                    <TableCell>{paper.title}</TableCell>
                    <TableCell>
                      {paper.submittedAt?.toDate ? paper.submittedAt.toDate().toLocaleDateString() : t.papers.recent}
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={getStatusLabel(paper.status)} 
                        color={getStatusColor(paper.status) as any} 
                        size="small" 
                      />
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