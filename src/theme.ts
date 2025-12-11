import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 320,
      md: 448,
      lg: 600,
      xl: 1200,
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      'SF Pro Text',
      'Segoe UI',
      'Roboto',
      'Helvetica Neue',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '20px',
      fontWeight: 600,
      lineHeight: '24px',
      color: '#000000',
      letterSpacing: '0.38px',
    },
    h2: {
      fontSize: '17px',
      fontWeight: 600,
      lineHeight: '20px',
      color: '#000000',
      letterSpacing: '-0.41px',
    },
    body1: {
      fontSize: '15px',
      fontWeight: 400,
      lineHeight: '18px',
      letterSpacing: '-0.24px',
    },
    body2: {
      fontSize: '13px',
      fontWeight: 400,
      lineHeight: '16px',
      letterSpacing: '-0.08px',
    },
  },
  palette: {
    primary: {
      main: '#000000',
    },
    secondary: {
      main: '#FFD60A',
    },
    text: {
      primary: '#000000',
      secondary: '#8E8E93',
    },
    background: {
      default: '#EFEFF4',
      paper: '#FFFFFF',
    },
    divider: 'rgba(60, 60, 67, 0.12)',
  },
  shape: {
    borderRadius: 12,
  },
  spacing: 8,
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontSize: '15px',
          fontWeight: 400,
          lineHeight: '18px',
          padding: '15px 20px',
          borderRadius: '12px',
          minHeight: '48px',
          letterSpacing: '-0.24px',
        },
      },
      variants: [
        {
          props: { variant: 'contained' },
          style: {
            backgroundColor: '#000000',
            color: '#FFFFFF',
            '&:hover': {
              backgroundColor: '#1C1C1E',
            },
          },
        },
        {
          props: { variant: 'outlined' },
          style: {
            backgroundColor: '#FFFFFF',
            color: '#000000',
            border: 'none',
            '&:hover': {
              backgroundColor: '#F2F2F7',
              border: 'none',
            },
          },
        },
      ],
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#FFFFFF',
            borderRadius: '12px',
            fontSize: '17px',
            fontWeight: 400,
            lineHeight: '20px',
            '& fieldset': {
              borderColor: 'transparent',
            },
            '&:hover fieldset': {
              borderColor: 'transparent',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#007AFF',
              borderWidth: '2px',
            },
          },
          '& .MuiInputLabel-root': {
            fontSize: '13px',
            fontWeight: 400,
            lineHeight: '16px',
            color: '#8E8E93',
          },
        },
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: {
          color: '#C7C7CC',
          padding: '0 8px 0 0',
          '&.Mui-checked': {
            color: '#FFD60A',
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: '#C7C7CC',
          padding: '0',
          '&.Mui-checked': {
            color: '#FFD60A',
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          padding: '8px',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          borderRadius: '12px',
          boxShadow: 'none',
        },
      },
    },
    MuiFormControlLabel: {
      styleOverrides: {
        root: {
          marginLeft: 0,
          marginRight: 0,
        },
      },
    },
  },
});

export default theme;

