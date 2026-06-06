import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import { AuthProvider, useAuth } from './context/AuthContext';
import MainLayout from './components/layout/MainLayout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import VendorManagement from './pages/VendorManagement';
import RFQList from './pages/RFQList';
import RFQCreation from './pages/RFQCreation';
import QuotationSubmission from './pages/QuotationSubmission';
import QuotationComparison from './pages/QuotationComparison';
import QuotationList from './pages/QuotationList';
import ApprovalWorkflow from './pages/ApprovalWorkflow';
import PurchaseOrderDocument from './pages/PurchaseOrderDocument';
import PurchaseOrderList from './pages/PurchaseOrderList';
import ActivityLogs from './pages/ActivityLogs';

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { token, isLoading } = useAuth();
  
  if (isLoading) return null;
  return token ? <MainLayout>{children}</MainLayout> : <Navigate to="/login" />;
};

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/vendors" element={<PrivateRoute><VendorManagement /></PrivateRoute>} />
            <Route path="/rfqs" element={<PrivateRoute><RFQList /></PrivateRoute>} />
            <Route path="/rfqs/new" element={<PrivateRoute><RFQCreation /></PrivateRoute>} />
            <Route path="/quotations" element={<PrivateRoute><QuotationList /></PrivateRoute>} />
            <Route path="/rfqs/:id/submit" element={<PrivateRoute><QuotationSubmission /></PrivateRoute>} />
            <Route path="/rfqs/:id/compare" element={<PrivateRoute><QuotationComparison /></PrivateRoute>} />
            <Route path="/approvals" element={<PrivateRoute><ApprovalWorkflow /></PrivateRoute>} />
            <Route path="/purchase-orders" element={<PrivateRoute><PurchaseOrderList /></PrivateRoute>} />
            <Route path="/purchase-orders/:id" element={<PrivateRoute><PurchaseOrderDocument /></PrivateRoute>} />
            <Route path="/audit" element={<PrivateRoute><ActivityLogs /></PrivateRoute>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
