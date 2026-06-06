import React from 'react';
import { 
  Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Chip, IconButton, Button
} from '@mui/material';
import { Visibility, CompareArrows } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const mockQuotations = [
  { id: 'QT-001', rfq: 'Laptop Procurement', vendor: 'TechSolutions Inc.', price: 12500, delivery: '7 Days', status: 'SUBMITTED' },
  { id: 'QT-002', rfq: 'Laptop Procurement', vendor: 'Global Logistics', price: 11800, delivery: '14 Days', status: 'UNDER_REVIEW' },
  { id: 'QT-003', rfq: 'Office Furniture', vendor: 'Modern Builders', price: 5400, delivery: '10 Days', status: 'ACCEPTED' },
];

const QuotationList: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>Quotations</Typography>
          <Typography variant="body2" color="text.secondary">Review and compare vendor submissions</Typography>
        </Box>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 3, border: '1px solid #e2e8f0' }} elevation={0}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>RFQ</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Vendor</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Total Price</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Delivery</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockQuotations.map((qt) => (
              <TableRow key={qt.id} hover>
                <TableCell sx={{ fontWeight: 600, color: '#2563eb' }}>{qt.id}</TableCell>
                <TableCell>{qt.rfq}</TableCell>
                <TableCell>{qt.vendor}</TableCell>
                <TableCell>${qt.price.toLocaleString()}</TableCell>
                <TableCell>{qt.delivery}</TableCell>
                <TableCell>
                  <Chip 
                    label={qt.status} 
                    size="small" 
                    color={qt.status === 'ACCEPTED' ? 'success' : 'primary'} 
                    sx={{ fontWeight: 600, borderRadius: 1 }}
                  />
                </TableCell>
                <TableCell align="right">
                  <IconButton size="small" color="primary"><Visibility fontSize="small" /></IconButton>
                  <Button 
                    size="small" 
                    startIcon={<CompareArrows />} 
                    onClick={() => navigate('/rfqs/RFQ-001/compare')}
                    sx={{ ml: 1 }}
                  >
                    Compare
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default QuotationList;
