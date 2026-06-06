import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Chip, IconButton, CircularProgress
} from '@mui/material';
import { ArrowBack, CheckCircle } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../utils/api';

const QuotationComparison: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quotations, setQuotations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuotations = async () => {
      try {
        const res = await api.get(`/quotations/rfq/${id}`);
        setQuotations(res.data);
      } catch (err) {
        console.error('Failed to fetch quotations', err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuotations();
  }, [id]);

  const handleSelect = async (quotationId: string) => {
    try {
      await api.post('/purchase-orders', { quotationId });
      navigate('/purchase-orders');
    } catch (err) {
      console.error('Failed to create PO', err);
      alert('Failed to select quotation');
    }
  };

  if (loading) return <CircularProgress />;

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4 }}>
        <IconButton onClick={() => navigate('/rfqs')} size="small"><ArrowBack /></IconButton>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>Compare Quotations</Typography>
      </Box>

      <Paper sx={{ p: 4, borderRadius: 3, mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>Active Quotations for RFQ</Typography>
        
        <TableContainer sx={{ border: '1px solid #e2e8f0', borderRadius: 2 }}>
          <Table>
            <TableHead sx={{ backgroundColor: '#f8fafc' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Feature / Vendor</TableCell>
                {quotations.map((q, i) => (
                  <TableCell key={i} align="center">
                    <Typography sx={{ fontWeight: 700 }}>{q.vendor.name}</Typography>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Total Price</TableCell>
                {quotations.map((q, i) => (
                  <TableCell key={i} align="center">${Number(q.totalPrice).toLocaleString()}</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Delivery Date</TableCell>
                {quotations.map((q, i) => (
                  <TableCell key={i} align="center">{new Date(q.deliveryDate).toLocaleDateString()}</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Vendor Rating</TableCell>
                {quotations.map((q, i) => (
                  <TableCell key={i} align="center">{q.vendor.performanceScore} / 5.0</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
                {quotations.map((q, i) => (
                  <TableCell key={i} align="center">
                    <Button 
                      variant="contained" 
                      color="success" 
                      size="small" 
                      startIcon={<CheckCircle />}
                      onClick={() => handleSelect(q.id)}
                    >
                      Select & Create PO
                    </Button>
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default QuotationComparison;
