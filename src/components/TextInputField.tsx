import { Box, IconButton } from '@mui/material';
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';


interface TextInputFieldProps {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

const TextInputField = ({ placeholder, value, onChange }: TextInputFieldProps) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'background.paper',
        borderRadius: '12px',
        padding: '14px 16px',
        gap: 1,
      }}
    >
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          border: 'none',
          outline: 'none',
          fontSize: '17px',
          fontWeight: 400,
          lineHeight: '20px',
          width: '100%',
          backgroundColor: 'transparent',
          fontFamily: 'inherit',
          color: '#000000',
        }}
      />
      <IconButton
        size="small"
        sx={{
          color: 'text.primary',
          padding: '2px',
        }}
      >
        <ModeEditOutlineOutlinedIcon sx={{ fontSize: '18px' }} />

      </IconButton>
    </Box>
  );
};

export default TextInputField;

