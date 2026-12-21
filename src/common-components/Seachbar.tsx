import { InputAdornment, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  fullWidth?: boolean;
  size?: 'small' | 'medium';
}

export const SearchBar = ({
  value,
  onChange,
  placeholder = 'Search...',
  fullWidth = false,
  size = 'small',
}: SearchBarProps) => {
  return (
    <TextField
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      fullWidth={fullWidth}
      size={size}
      variant="outlined"
      sx={{
        width: fullWidth ? '100%' : 240,
        minWidth: 0,
        '& .MuiOutlinedInput-root': {
          height: 32,
          borderRadius: '7px',
          backgroundColor: '#FFFFFF',
          color: '#183153',
          '& fieldset': {
            borderColor: '#DCE4F0',
          },
          '&:hover fieldset': {
            borderColor: '#B8C5D6',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#4169B2',
            borderWidth: 1,
          },
        },
        '& .MuiInputBase-input': {
          py: 0.75,
          px: 0.5,
          fontSize: 12,
          lineHeight: 1.4,
          '&::placeholder': {
            color: '#52647A',
            opacity: 1,
          },
        },
        '& .MuiInputAdornment-root': {
          mr: 0.5,
          color: '#64748B',
        },
        '& .MuiSvgIcon-root': {
          fontSize: 16,
        },
      }}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon color="action" />
            </InputAdornment>
          ),
        },
      }}
    />
  );
};
