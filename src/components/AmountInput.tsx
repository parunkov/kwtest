import { Box, IconButton, Typography } from '@mui/material';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';

interface AmountInputProps {
  label: string;
  currency: string;
  value: string;
  onChange: (value: string) => void;
  focused?: boolean;
}

const AmountInput = ({ label, currency, value, onChange, focused = false }: AmountInputProps) => {
  const handleDecrement = () => {
    const numValue = parseFloat(value.replace(/\s/g, '')) || 0;
    if (numValue > 0) {
      onChange((numValue - 1).toString());
    }
  };

  const handleIncrement = () => {
    const numValue = parseFloat(value.replace(/\s/g, '')) || 0;
    onChange((numValue + 1).toString());
  };

  return (
    <Box>
      <Typography
        variant="body2"
        sx={{
          color: 'text.secondary',
          mb: 1,
        }}
      >
        {label}
      </Typography>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'background.paper',
          borderRadius: '12px',
          padding: '12px 16px',
          border: focused ? '2px solid #007AFF' : 'none',
          gap: 1,
        }}
      >
        <IconButton
          onClick={handleDecrement}
          size="small"
          sx={{
            color: 'text.primary',
            padding: '4px',
          }}
        >
          <RemoveIcon fontSize="small" />
        </IconButton>
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              fontSize: '11px',
              lineHeight: '13px',
            }}
          >
            {currency}
          </Typography>
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{
              border: 'none',
              outline: 'none',
              textAlign: 'center',
              fontSize: '17px',
              fontWeight: 400,
              lineHeight: '20px',
              width: '100%',
              backgroundColor: 'transparent',
              fontFamily: 'inherit',
            }}
          />
        </Box>
        <IconButton
          onClick={handleIncrement}
          size="small"
          sx={{
            color: 'text.primary',
            padding: '4px',
          }}
        >
          <AddIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
};

export default AmountInput;
