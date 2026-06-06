import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, Paper, TextField, Divider, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Alert, CircularProgress
} from '@mui/material';
import { ArrowBack, Send } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../utils/api';

const QuotationSubmission: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rfq, setRfq] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [prices, setPrices] = useState<{[key: string]: number}>({});
  const [deliveryDays, setDeliveryDays] = useState(7);

  useEffect(() => {
    const fetchRFQ = async () => {
      try {
        const res = await api.get(`/rfqs/${id}`);
        setRfq(res.data.data);
      } catch (err) {
        console.error('Failed to fetch RFQ', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRFQ();
  }, [id]);

  const handlePriceChange = (itemId: string, value: string) => {
    setPrices({ ...prices, [itemId]: parseFloat(value) || 0 });
  };

  const calculateTotal = () => {
    if (!rfq) return 0;
    return rfq.items.reduce((acc: number, item: any) => acc + (prices[item.id] || 0) * Number(item.quantity), 0);
  };

  const handleSubmit = async () => {
    try {
      const items = rfq.items.map((item: any) => ({
        description: item.description,
        quantity: Number(item.quantity),
        unitPrice: prices[item.id] || 0,
        totalPrice: (prices[item.id] || 0) * Number(item.quantity)
      }));

      await api.post('/quotations', {
        rfqId: id,
        totalPrice: calculateTotal(),
        deliveryDate: new Date(Date.now() + deliveryDays * 24 * 60 * 60 * 1000),
        items
      });
      setSuccess(true);
      setTimeout(() => navigate('/rfqs'), 2000);
    } catch (err) {
      console.error('Failed to submit quotation', err);
      alert('Error submitting quotation');
    }
  };

  if (loading) return <CircularProgress />;
  if (!rfq) return <Typography>RFQ not found</Typography>;

  const total = calculateTotal();

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4 }}>
        <IconButton onClick={() => navigate('/rfqs')} size="small"><ArrowBack /></IconButton>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>Submit Quotation</Typography>
      </Box>

      {success && <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>Quotation submitted successfully!</Alert>}

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 3 }}>
        <Box>
          <Paper sx={{ p: 4, borderRadius: 3, mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>RFQ Details: {rfq.title}</Typography>
            <TableContainer sx={{ border: '1px solid #e2e8f0', borderRadius: 2, mb: 4 }}>
              <Table size="small">
                <TableHead sx={{ backgroundColor: '#f8fafc' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Item Description</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Qty</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Unit Price ($)</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Line Total ($)</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rfq.items.map((item: any) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.description}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>
                        <TextField 
                          variant="standard" 
                          size="small" 
                          placeholder="0.00" 
                          sx={{ width: 100 }} 
                          value={prices[item.id] || ''}
                          onChange={(e) => handlePriceChange(item.id, e.target.value)}
                        />
                      </TableCell>
                      <TableCell>${((prices[item.id] || 0) * Number(item.quantity)).toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>Delivery & Terms</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
              <TextField 
                fullWidth 
                label="Delivery Timeline (Days)" 
                type="number" 
                size="small" 
                value={deliveryDays}
                onChange={(e) => setDeliveryDays(parseInt(e.target.value) || 0)}
              />
            </Box>
          </Paper>
        </Box>

        <Box>
          <Paper sx={{ p: 3, borderRadius: 3, backgroundColor: '#fdfdfd', border: '1px solid #e2e8f0' }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>Summary</Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">Total Quote Amount:</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>${total.toLocaleString()}</Typography>
            </Box>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h6">Final Total:</Typography>
              <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>${total.toLocaleString()}</Typography>
            </Box>
            <Button 
              variant="contained" 
              fullWidth 
              startIcon={<Send />} 
              size="large" 
              onClick={handleSubmit}
              disabled={total <= 0}
            >
              Submit Quotation
            </Button>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default QuotationSubmission;
