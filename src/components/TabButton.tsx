import { Button } from '@mui/material';

interface TabButtonProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

const TabButton = ({ label, selected, onClick }: TabButtonProps) => {
  return (
    <Button
      variant={selected ? 'contained' : 'outlined'}
      onClick={onClick}
      sx={{
        px: 3,
      }}
    >
      {label}
    </Button>
  );
};

export default TabButton;
