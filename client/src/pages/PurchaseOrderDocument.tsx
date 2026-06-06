import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Paper, Button, Divider, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, CircularProgress
} from '@mui/material';
import { ArrowBack, Download, Print, Email, CheckCircle } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import api from '../utils/api';

const PurchaseOrderDocument: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [po, setPo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPO = async () => {
      try {
        const res = await api.get(`/purchase-orders`);
        const found = res.data.find((p: any) => p.id === id);
        setPo(found);
      } catch (err) {
        console.error('Failed to fetch PO', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPO();
  }, [id]);

  const handleDownloadPDF = () => {
    if (!po) return;
    const doc = new jsPDF() as any;
    
    doc.setFontSize(22);
    doc.text("PURCHASE ORDER", 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`PO Number: ${po.poNumber}`, 20, 40);
    doc.text(`Date: ${new Date(po.createdAt).toLocaleDateString()}`, 20, 50);
    doc.text(`Vendor: ${po.quotation.vendor.name}`, 20, 70);
    doc.text(`Status: ${po.status}`, 20, 80);

    const items = po.quotation.items.map((item: any) => [
      item.description,
      item.quantity.toString(),
      `$${Number(item.unitPrice).toFixed(2)}`,
      `$${Number(item.totalPrice).toFixed(2)}`
    ]);

    (doc as any).autoTable({
      head: [['Description', 'Qty', 'Unit Price', 'Total']],
      body: items,
      startY: 100
    });

    const finalY = (doc as any).lastAutoTable.finalY + 10;
    doc.text(`Total Amount: $${Number(po.totalAmount).toLocaleString()}`, 140, finalY);

    doc.save(`${po.poNumber}.pdf`);
  };

  if (loading) return <CircularProgress />;
  if (!po) return <Typography>PO not found</Typography>;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton onClick={() => navigate('/purchase-orders')} size="small"><ArrowBack /></IconButton>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>Purchase Order</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" startIcon={<Print />}>Print</Button>
          <Button variant="contained" startIcon={<Download />} onClick={handleDownloadPDF}>Download PDF</Button>
        </Box>
      </Box>

      <Paper sx={{ p: 6, borderRadius: 3, maxWidth: 800, mx: 'auto', border: '1px solid #e2e8f0' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 6 }}>
          <Box>
            <Typography variant="h5" color="primary" sx={{ fontWeight: 800, mb: 1 }}>VendorBridge ERP</Typography>
            <Typography variant="body2" color="text.secondary">123 Business Plaza, Tech Hub</Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>PO #{po.poNumber}</Typography>
            <Typography variant="body2" color="text.secondary">Date: {new Date(po.createdAt).toLocaleDateString()}</Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 4 }} />

        <Box sx={{ display: 'flex', gap: 10, mb: 6 }}>
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.secondary', mb: 1 }}>VENDOR</Typography>
            <Typography sx={{ fontWeight: 600 }}>{po.quotation.vendor.name}</Typography>
          </Box>
        </Box>

        <TableContainer sx={{ mb: 6 }}>
          <Table>
            <TableHead sx={{ backgroundColor: '#f8fafc' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                <TableCell align="center" sx={{ fontWeight: 700 }}>Qty</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>Unit Price</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {po.quotation.items.map((item: any) => (
                <TableRow key={item.id}>
                  <TableCell>{item.description}</TableCell>
                  <TableCell align="center">{item.quantity}</TableCell>
                  <TableCell align="right">${Number(item.unitPrice).toFixed(2)}</TableCell>
                  <TableCell align="right">${Number(item.totalPrice).toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Box sx={{ width: 300 }}>
            <Divider sx={{ my: 1 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Total:</Typography>
              <Typography variant="h6" color="primary" sx={{ fontWeight: 800 }}>${Number(po.totalAmount).toLocaleString()}</Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ mt: 10, pt: 4, borderTop: '1px solid #e2e8f0', textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Authorized Signature: _______________________
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 0.5, mt: 2, color: 'success.main' }}>
            <CheckCircle fontSize="small" />
            <Typography variant="caption" sx={{ fontWeight: 700 }}>{po.status} VERSION</Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default PurchaseOrderDocument;
