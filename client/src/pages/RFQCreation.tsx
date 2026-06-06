import React, { useState } from 'react';
import { 
  Box, Typography, Button, Paper, TextField, MenuItem, Divider, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Alert
} from '@mui/material';
import { Add, Delete, Save, ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const RFQCreation: React.FC = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([{ id: 1, description: '', quantity: 1, unit: 'Units' }]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [error, setError] = useState('');

  const addItem = () => {
    setItems([...items, { id: Date.now(), description: '', quantity: 1, unit: 'Units' }]);
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleItemChange = (id: number, field: string, value: any) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        title,
        description,
        deadline: new Date(deadline).toISOString(),
        items: items.map(({ id, ...rest }) => rest)
      };

      await api.post('/rfqs', payload);
      navigate('/rfqs');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create RFQ');
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4 }}>
        <IconButton onClick={() => navigate('/rfqs')} size="small"><ArrowBack /></IconButton>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>Create New RFQ</Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      <Paper sx={{ p: 4, borderRadius: 3, mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>Basic Information</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3 }}>
          <Box sx={{ gridColumn: 'span 2' }}>
            <TextField 
              fullWidth label="RFQ Title" 
              placeholder="e.g. Annual Office Stationery Supplies" 
              size="small" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Box>
          <Box sx={{ gridColumn: 'span 2' }}>
            <TextField 
              fullWidth label="Description" 
              multiline rows={3} 
              placeholder="Detailed requirements..." 
              size="small" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Box>
          <TextField 
            fullWidth label="Deadline" 
            type="date" size="small" 
            slotProps={{ inputLabel: { shrink: true } }} 
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </Box>

        <Divider sx={{ my: 4 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Product / Service Items</Typography>
          <Button startIcon={<Add />} onClick={addItem} size="small" variant="outlined">Add Item</Button>
        </Box>

        <TableContainer sx={{ border: '1px solid #e2e8f0', borderRadius: 2 }}>
          <Table size="small">
            <TableHead sx={{ backgroundColor: '#f8fafc' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Description</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Quantity</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Unit</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <TextField 
                      fullWidth 
                      variant="standard" 
                      placeholder="Item name/description" 
                      value={item.description}
                      onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField 
                      type="number" 
                      variant="standard" 
                      sx={{ width: 80 }} 
                      value={item.quantity}
                      onChange={(e) => handleItemChange(item.id, 'quantity', e.target.value)}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField 
                      variant="standard" 
                      sx={{ width: 100 }} 
                      value={item.unit}
                      onChange={(e) => handleItemChange(item.id, 'unit', e.target.value)}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small" color="error" onClick={() => removeItem(item.id)} disabled={items.length === 1}>
                      <Delete fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ mt: 6, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button variant="outlined" onClick={() => navigate('/rfqs')}>Cancel</Button>
          <Button variant="contained" startIcon={<Save />} onClick={handleSubmit}>Create RFQ</Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default RFQCreation;
