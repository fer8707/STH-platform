import React, { useState } from 'react';
import { TextField, Button, Paper, Typography, Box, Alert } from '@mui/material';
import { auth, db } from '@/lib/firebaseConfig';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export default function SignUpForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    organization: ''
  });
  const [error, setError] = useState('');

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      // 1. Create user in Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        formData.email, 
        formData.password
      );
      const user = userCredential.user;

      // 2. Create user profile in Firestore with 'author' role
      await setDoc(doc(db, "users", user.uid), {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        organization: formData.organization,
        role: "author", // Default role
        createdAt: serverTimestamp()
      });

      console.log("User registered as author successfully");
      // Redirect logic here (e.g., to /dashboard)
      
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom align="center">
          Create Author Account
        </Typography>
        
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <form onSubmit={handleSignUp}>
          <TextField
            fullWidth
            label="First Name"
            margin="normal"
            required
            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
          />
          <TextField
            fullWidth
            label="Last Name"
            margin="normal"
            required
            onChange={(e) => setFormData({...formData, lastName: e.target.value})}
          />
          <TextField
            fullWidth
            label="Organization"
            placeholder="e.g. UAM Azcapotzalco"
            margin="normal"
            required
            onChange={(e) => setFormData({...formData, organization: e.target.value})}
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            required
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            required
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          <Button 
            fullWidth 
            variant="contained" 
            type="submit" 
            sx={{ mt: 3, bgcolor: '#1976d2' }}
          >
            Register as Author
          </Button>
        </form>
      </Paper>
    </Box>
  );
}