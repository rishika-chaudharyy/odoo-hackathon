import React from 'react';
import { 
  Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Chip, Button, IconButton, Divider
} from '@mui/material';
import { Check, Close, Visibility, History } from '@mui/icons-material';

const mockApprovals = [
  { id: 'APP-101', type: 'Purchase Order', title: 'Laptop Procurement', requestedBy: 'John Doe', amount: 15400, status: 'PENDING' },
  { id: 'APP-102', type: 'RFQ', title: 'Office Supplies', requestedBy: 'Jane Smith', amount: 2500, status: 'APPROVED' },
];

const ApprovalWorkflow: React.FC = () => {
  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>Approval Workflow</Typography>
          <Typography variant="body2" color="text.secondary">Review and manage procurement approval requests</Typography>
        </Box>
        <Button variant="outlined" startIcon={<History />}>View History</Button>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 3, border: '1px solid #e2e8f0' }} elevation={0}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Request ID</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Requested By</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Amount</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockApprovals.map((app) => (
              <TableRow key={app.id} hover>
                <TableCell sx={{ fontWeight: 600 }}>{app.id}</TableCell>
                <TableCell>{app.type}</TableCell>
                <TableCell>{app.title}</TableCell>
                <TableCell>{app.requestedBy}</TableCell>
                <TableCell>${app.amount.toLocaleString()}</TableCell>
                <TableCell>
                  <Chip 
                    label={app.status} 
                    size="small" 
                    color={app.status === 'APPROVED' ? 'success' : 'warning'} 
                    sx={{ fontWeight: 600, borderRadius: 1 }}
                  />
                </TableCell>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                    <IconButton size="small" color="success" disabled={app.status !== 'PENDING'}><Check /></IconButton>
                    <IconButton size="small" color="error" disabled={app.status !== 'PENDING'}><Close /></IconButton>
                    <IconButton size="small" color="primary"><Visibility /></IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Divider sx={{ my: 6 }} />
      
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>Approval SLA Tracking</Typography>
      <Paper sx={{ p: 3, borderRadius: 3, backgroundColor: '#f8fafc', border: '1px dashed #cbd5e1' }}>
        <Typography variant="body2" color="text.secondary">
          Average approval time: 4.2 hours. Your team is performing within the target SLA (8 hours).
        </Typography>
      </Paper>
    </Box>
  );
};

export default ApprovalWorkflow;
