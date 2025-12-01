import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Tooltip,
  Box,
  useTheme,
} from '@mui/material';
import {
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  DashboardCustomize as DashboardIcon,
  Notifications as NotificationsIcon,
} from '@mui/icons-material';
import { useTheme as useCustomTheme } from '../context/ThemeContext';

const Header = () => {
  const { isDark, toggleTheme } = useCustomTheme();
  const theme = useTheme();

  return (
    <AppBar 
      position="fixed"
      elevation={0}
      sx={{
        background: isDark 
          ? 'rgba(15, 23, 42, 0.95)'
          : 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(20px)',
        borderBottom: isDark
          ? '1px solid rgba(255, 255, 255, 0.08)'
          : '1px solid rgba(0, 0, 0, 0.06)',
        zIndex: theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              background: isDark
                ? 'rgba(129, 140, 248, 0.15)'
                : 'rgba(99, 102, 241, 0.1)',
              borderRadius: '14px',
              p: '10px',
              mr: 2,
            }}
          >
            <DashboardIcon 
              sx={{ 
                color: isDark ? '#818cf8' : '#6366f1',
                fontSize: '28px',
              }} 
            />
          </Box>
          
          <Typography
            variant="h5"
            component="h1"
            sx={{
              fontWeight: 700,
              background: isDark
                ? 'linear-gradient(135deg, #818cf8 0%, #a78bfa 100%)'
                : 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.025em',
            }}
          >
            TaskFlow
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title="Notifications">
            <IconButton
              sx={{
                color: isDark ? '#cbd5e1' : '#64748b',
                background: isDark 
                  ? 'rgba(255, 255, 255, 0.05)'
                  : 'rgba(0, 0, 0, 0.03)',
                borderRadius: '10px',
                '&:hover': {
                  background: isDark 
                    ? 'rgba(129, 140, 248, 0.15)'
                    : 'rgba(99, 102, 241, 0.08)',
                  color: isDark ? '#818cf8' : '#6366f1',
                },
              }}
            >
              <NotificationsIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
            <IconButton
              onClick={toggleTheme}
              sx={{
                color: isDark ? '#fbbf24' : '#6366f1',
                background: isDark 
                  ? 'rgba(251, 191, 36, 0.1)'
                  : 'rgba(99, 102, 241, 0.1)',
                border: isDark 
                  ? '1px solid rgba(251, 191, 36, 0.2)'
                  : '1px solid rgba(99, 102, 241, 0.2)',
                borderRadius: '12px',
                p: 1.5,
                transition: 'all 0.2s ease',
                '&:hover': {
                  background: isDark 
                    ? 'rgba(251, 191, 36, 0.2)'
                    : 'rgba(99, 102, 241, 0.15)',
                  transform: 'scale(1.05)',
                },
              }}
            >
              {isDark ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;