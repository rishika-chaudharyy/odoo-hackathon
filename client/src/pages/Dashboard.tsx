import React, { useState, useEffect } from 'react';
import { Paper, Typography, Box, Card, CardContent } from '@mui/material';
import { ShoppingCart, Business, Assignment, TrendingUp } from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import api from '../utils/api';

const Dashboard: React.FC = () => {
  const [statsData, setStatsData] = useState({
    totalVendors: '0',
    activeRfqs: '0',
    pendingPos: '0',
    totalSavings: '$0'
  });
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsRes = await api.get('/dashboard/stats');
        setStatsData(statsRes.data);
        const chartRes = await api.get('/dashboard/charts');
        setChartData(chartRes.data);
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      }
    };
    fetchData();
  }, []);

  const stats = [
    { title: 'Total Vendors', value: statsData.totalVendors, icon: <Business />, color: '#2563eb' },
    { title: 'Active RFQs', value: statsData.activeRfqs, icon: <Assignment />, color: '#10b981' },
    { title: 'Pending POs', value: statsData.pendingPos, icon: <ShoppingCart />, color: '#f59e0b' },
    { title: 'Total Savings', value: `$${statsData.totalSavings}`, icon: <TrendingUp />, color: '#8b5cf6' },
  ];

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 700 }}>
        Dashboard Overview
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 3, mb: 4 }}>
        {stats.map((stat) => (
          <Card key={stat.title} sx={{ borderRadius: 3, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', p: 3 }}>
              <Box sx={{ 
                p: 1.5, 
                borderRadius: 2, 
                backgroundColor: `${stat.color}15`, 
                color: stat.color,
                mr: 2,
                display: 'flex'
              }}>
                {stat.icon}
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  {stat.title}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {stat.value}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 3 }}>
        <Paper sx={{ p: 3, borderRadius: 3, height: 400, border: '1px solid #e2e8f0' }} elevation={0}>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
            Procurement Savings (Monthly)
          </Typography>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={chartData.length > 0 ? chartData : []}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="value" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Paper>

        <Paper sx={{ p: 3, borderRadius: 3, height: 400, border: '1px solid #e2e8f0' }} elevation={0}>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
            Vendor Growth
          </Typography>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={chartData.length > 0 ? chartData : []}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
              <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 6, fill: '#8b5cf6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Box>
    </Box>
  );
};

export default Dashboard;
