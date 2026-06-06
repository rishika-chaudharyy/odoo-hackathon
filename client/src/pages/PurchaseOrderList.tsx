import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Chip, IconButton, Button, CircularProgress
} from '@mui/material';
import { Visibility, Download, Receipt } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const PurchaseOrderList: React.FC = () => {
  const navigate = useNavigate();
  const [pos, setPos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPos = async () => {
      try {
        const res = await api.get('/purchase-orders');
        setPos(res.data);
      } catch (err) {
        console.error('Failed to fetch POs', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPos();
  }, []);

  if (loading) return <CircularProgress />;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>Purchase Orders</Typography>
          <Typography variant="body2" color="text.secondary">Manage procurement contracts and invoices</Typography>
        </Box>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 3, border: '1px solid #e2e8f0' }} elevation={0}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>PO Number</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Vendor</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Total Amount</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {pos.map((po) => (
              <TableRow key={po.id} hover>
                <TableCell sx={{ fontWeight: 700, color: '#2563eb' }}>{po.poNumber}</TableCell>
                <TableCell>{po.quotation.vendor.name}</TableCell>
                <TableCell>${Number(po.totalAmount).toLocaleString()}</TableCell>
                <TableCell>{new Date(po.createdAt).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Chip 
                    label={po.status} 
                    size="small" 
                    color={po.status === 'APPROVED' ? 'success' : po.status === 'COMPLETED' ? 'primary' : 'warning'} 
                    sx={{ fontWeight: 600, borderRadius: 1 }}
                  />
                </TableCell>
                <TableCell align="right">
                  <IconButton size="small" color="primary" onClick={() => navigate(`/purchase-orders/${po.id}`)}><Visibility /></IconButton>
                  <Button size="small" startIcon={<Receipt />} sx={{ ml: 1 }}>Invoice</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default PurchaseOrderList;
