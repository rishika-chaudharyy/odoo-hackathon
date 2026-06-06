import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Chip, IconButton, TextField, InputAdornment, LinearProgress, CircularProgress
} from '@mui/material';
import { Add, Search, FilterList, Edit, Visibility, Block } from '@mui/icons-material';
import api from '../utils/api';

const VendorManagement: React.FC = () => {
  const [vendors, setVendors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const res = await api.get('/vendors');
        setVendors(res.data.data);
      } catch (err) {
        console.error('Failed to fetch vendors', err);
      } finally {
        setLoading(false);
      }
    };
    fetchVendors();
  }, []);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>Vendors</Typography>
          <Typography variant="body2" color="text.secondary">Maintain and monitor your vendor relationships</Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} sx={{ borderRadius: 2 }}>
          Add Vendor
        </Button>
      </Box>

      <Paper sx={{ p: 2, mb: 4, borderRadius: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
        <TextField
          size="small"
          placeholder="Search vendors..."
          sx={{ flexGrow: 1 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
        <Button startIcon={<FilterList />} variant="outlined" sx={{ borderRadius: 2 }}>Filter</Button>
      </Paper>

      <TableContainer component={Paper} sx={{ borderRadius: 3, border: '1px solid #e2e8f0' }} elevation={0}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Vendor Name</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Category</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Contact Email</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Ranking</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Perf. Score</TableCell>
              <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {vendors.map((vendor) => (
              <TableRow key={vendor.id} hover>
                <TableCell sx={{ fontWeight: 700 }}>{vendor.name}</TableCell>
                <TableCell>{vendor.category}</TableCell>
                <TableCell>{vendor.email}</TableCell>
                <TableCell>
                  <Chip 
                    label={vendor.status} 
                    size="small" 
                    color={vendor.status === 'ACTIVE' ? 'success' : vendor.status === 'INACTIVE' ? 'default' : 'error'} 
                    variant="outlined" 
                    sx={{ fontWeight: 600, borderRadius: 1 }}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>#{vendor.ranking || 'N/A'}</Typography>
                </TableCell>
                <TableCell>
                  <Box sx={{ width: '100%', mr: 1 }}>
                    <Typography variant="caption">{vendor.performanceScore}/5.0</Typography>
                    <LinearProgress variant="determinate" value={(vendor.performanceScore / 5) * 100} sx={{ height: 6, borderRadius: 3 }} />
                  </Box>
                </TableCell>
                <TableCell align="right">
                  <IconButton size="small" color="primary"><Visibility fontSize="small" /></IconButton>
                  <IconButton size="small"><Edit fontSize="small" /></IconButton>
                  <IconButton size="small" color="error"><Block fontSize="small" /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default VendorManagement;
