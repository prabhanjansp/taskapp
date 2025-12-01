import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CssBaseline, Box } from '@mui/material';
import { CustomThemeProvider } from './context/ThemeContext';
import { CustomSnackbarProvider } from './context/SnackbarContext';
import Dashboard from './pages/Dashboard';
import Header from './components/Header';

function App() {
  return (
    <CustomThemeProvider>
      <CustomSnackbarProvider>
        <CssBaseline />
        <Router>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Header />
            <Box 
              component="main" 
              sx={{ 
                flexGrow: 1,
                pt: 8, // Add padding for fixed header
              }}
            >
              <Routes>
                <Route path="/" element={<Dashboard />} />
              </Routes>
            </Box>
          </Box>
        </Router>
      </CustomSnackbarProvider>
    </CustomThemeProvider>
  );
}

export default App;