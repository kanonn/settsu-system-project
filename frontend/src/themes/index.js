import { createTheme } from '@mui/material/styles';

// Mantis 风格的颜色配置
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1890ff',
      light: '#4dabf5',
      dark: '#115293',
      contrastText: '#fff'
    },
    secondary: {
      main: '#8c8c8c',
      light: '#b3b3b3',
      dark: '#595959',
      contrastText: '#fff'
    },
    success: {
      main: '#52c41a',
      light: '#73d13d',
      dark: '#389e0d'
    },
    warning: {
      main: '#faad14',
      light: '#ffc53d',
      dark: '#d48806'
    },
    error: {
      main: '#ff4d4f',
      light: '#ff7875',
      dark: '#cf1322'
    },
    info: {
      main: '#1890ff',
      light: '#69c0ff',
      dark: '#096dd9'
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff'
    },
    text: {
      primary: '#262626',
      secondary: '#8c8c8c'
    },
    divider: '#f0f0f0'
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 600,
      fontSize: '2.375rem',
      lineHeight: 1.21
    },
    h2: {
      fontWeight: 600,
      fontSize: '1.875rem',
      lineHeight: 1.27
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.33
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.4
    },
    h5: {
      fontWeight: 600,
      fontSize: '1rem',
      lineHeight: 1.5
    },
    h6: {
      fontWeight: 500,
      fontSize: '0.875rem',
      lineHeight: 1.57
    },
    body1: {
      fontSize: '0.875rem',
      lineHeight: 1.57
    },
    body2: {
      fontSize: '0.75rem',
      lineHeight: 1.66
    },
    button: {
      textTransform: 'none',
      fontWeight: 500
    }
  },
  shape: {
    borderRadius: 8
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none'
          }
        },
        containedPrimary: {
          '&:hover': {
            backgroundColor: '#40a9ff'
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 14px 0 rgba(32, 40, 45, 0.08)'
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8
          }
        }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: '12px 16px',
          borderBottom: '1px solid #f0f0f0'
        },
        head: {
          fontWeight: 600,
          backgroundColor: '#fafafa'
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: 'none',
          boxShadow: '2px 0 8px 0 rgba(29, 35, 41, 0.05)'
        }
      }
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          marginBottom: 4,
          '&.Mui-selected': {
            backgroundColor: 'rgba(24, 144, 255, 0.08)',
            '&:hover': {
              backgroundColor: 'rgba(24, 144, 255, 0.12)'
            }
          }
        }
      }
    }
  }
});

export default theme;
