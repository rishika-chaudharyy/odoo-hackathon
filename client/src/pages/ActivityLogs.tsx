import React from 'react';
import { 
  Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Avatar, Chip
} from '@mui/material';
import { History, Person, Assignment, Business } from '@mui/icons-material';

const mockLogs = [
  { id: 1, user: 'Admin', activity: 'Created RFQ', detail: 'Laptop Procurement (RFQ-001)', time: '10 mins ago', type: 'RFQ' },
  { id: 2, user: 'John Doe', activity: 'Registered Vendor', detail: 'TechSolutions Inc.', time: '1 hour ago', type: 'VENDOR' },
  { id: 3, user: 'Manager', activity: 'Approved PO', detail: 'PO-2026-001', time: '2 hours ago', type: 'PO' },
  { id: 4, user: 'Procurement', activity: 'Sent Quotation', detail: 'Global Logistics', time: '5 hours ago', type: 'QUOTATION' },
];

const ActivityLogs: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'RFQ': return <Assignment fontSize="small" />;
      case 'VENDOR': return <Business fontSize="small" />;
      default: return <History fontSize="small" />;
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>Activity Logs</Typography>
        <Typography variant="body2" color="text.secondary">Audit trail of all administrative and procurement actions</Typography>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 3, border: '1px solid #e2e8f0' }} elevation={0}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>User</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Activity</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Details</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Time</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockLogs.map((log) => (
              <TableRow key={log.id} hover>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: '#e2e8f0' }}><Person fontSize="small" sx={{ color: '#64748b' }} /></Avatar>
                    <Typography sx={{ fontWeight: 600, fontSize: '0.9rem' }}>{log.user}</Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {getIcon(log.type)}
                    <Typography sx={{ fontSize: '0.9rem' }}>{log.activity}</Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">{log.detail}</Typography>
                </TableCell>
                <TableCell>
                  <Chip label={log.time} size="small" variant="outlined" sx={{ borderRadius: 1 }} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ActivityLogs;
