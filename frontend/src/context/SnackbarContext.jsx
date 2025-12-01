import React, { createContext, useContext } from 'react';
import { SnackbarProvider, useSnackbar } from 'notistack';

const SnackbarContext = createContext();

export const useSnackbarContext = () => {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error('useSnackbarContext must be used within a SnackbarProvider');
  }
  return context;
};

const SnackbarProviderComponent = ({ children }) => {
  const { enqueueSnackbar } = useSnackbar();

  const showToast = (message, variant = 'default') => {
    enqueueSnackbar(message, { 
      variant,
      anchorOrigin: {
        vertical: 'top',
        horizontal: 'right',
      },
      autoHideDuration: 3000,
    });
  };

  return (
    <SnackbarContext.Provider value={{ showToast }}>
      {children}
    </SnackbarContext.Provider>
  );
};

export const CustomSnackbarProvider = ({ children }) => {
  return (
    <SnackbarProvider
      maxSnack={3}
      Components={{
        success: CustomSuccessSnackbar,
        error: CustomErrorSnackbar,
        warning: CustomWarningSnackbar,
        info: CustomInfoSnackbar,
      }}
    >
      <SnackbarProviderComponent>
        {children}
      </SnackbarProviderComponent>
    </SnackbarProvider>
  );
};

// Custom Snackbar Components
const CustomSuccessSnackbar = React.forwardRef((props, ref) => (
  <div
    ref={ref}
    style={{
      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      color: 'white',
      borderRadius: '12px',
      padding: '12px 20px',
      fontWeight: 600,
      boxShadow: '0 8px 25px rgba(79, 172, 254, 0.3)',
    }}
    {...props}
  />
));

const CustomErrorSnackbar = React.forwardRef((props, ref) => (
  <div
    ref={ref}
    style={{
      background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
      color: 'white',
      borderRadius: '12px',
      padding: '12px 20px',
      fontWeight: 600,
      boxShadow: '0 8px 25px rgba(255, 107, 107, 0.3)',
    }}
    {...props}
  />
));

const CustomWarningSnackbar = React.forwardRef((props, ref) => (
  <div
    ref={ref}
    style={{
      background: 'linear-gradient(135deg, #ffd93d 0%, #ff9a3d 100%)',
      color: 'white',
      borderRadius: '12px',
      padding: '12px 20px',
      fontWeight: 600,
      boxShadow: '0 8px 25px rgba(255, 217, 61, 0.3)',
    }}
    {...props}
  />
));

const CustomInfoSnackbar = React.forwardRef((props, ref) => (
  <div
    ref={ref}
    style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      borderRadius: '12px',
      padding: '12px 20px',
      fontWeight: 600,
      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
    }}
    {...props}
  />
));