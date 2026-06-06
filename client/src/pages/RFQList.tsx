import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Chip, IconButton, TextField, InputAdornment
} from '@mui/material';
import { Add, Search, Visibility, AssignmentInd } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const RFQList: React.FC = () => {
  const navigate = useNavigate();
  const [rfqs, setRfqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRfqs = async () => {
      try {
        const res = await api.get('/rfqs');
        setRfqs(res.data.data);
      } catch (err) {
        console.error('Failed to fetch RFQs', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRfqs();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PUBLISHED': return 'success';
      case 'DRAFT': return 'default';
      case 'CLOSED': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>RFQs</Typography>
          <Typography variant="body2" color="text.secondary">Request for Quotations from your vendors</Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => navigate('/rfqs/new')} sx={{ borderRadius: 2 }}>
          Create RFQ
        </Button>
      </Box>

      <Paper sx={{ p: 2, mb: 4, borderRadius: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
        <TextField
          size="small"
          placeholder="Search RFQs..."
          sx={{ flexGrow: 1 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      </Paper>

      <TableContainer component={Paper} sx={{ borderRadius: 3, border: '1px solid #e2e8f0' }} elevation={0}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Deadline</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Quotations</TableCell>
              <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rfqs.map((rfq) => (
              <TableRow key={rfq.id} hover>
                <TableCell sx={{ fontWeight: 600, color: '#2563eb' }}>{rfq.title}</TableCell>
                <TableCell>{new Date(rfq.deadline).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Chip 
                    label={rfq.status} 
                    size="small" 
                    color={getStatusColor(rfq.status) as any} 
                    sx={{ fontWeight: 600, borderRadius: 1 }}
                  />
                </TableCell>
                <TableCell>{rfq._count?.quotations || 0}</TableCell>
                <TableCell align="right">
                  <IconButton size="small" color="primary" onClick={() => navigate(`/rfqs/${rfq.id}`)}><Visibility fontSize="small" /></IconButton>
                  <IconButton size="small" color="secondary" onClick={() => navigate(`/quotations/compare/${rfq.id}`)}><AssignmentInd fontSize="small" /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default RFQList;
