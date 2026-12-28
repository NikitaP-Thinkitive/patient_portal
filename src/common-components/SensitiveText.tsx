
import { useState } from 'react';

import { Box, IconButton, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';

import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';

interface SensitiveTextProps {
  value: string;
  visibleStart?: number;
  visibleEnd?: number;
  initiallyHidden?: boolean;
  maskChar?: string;
  textSx?: SxProps<Theme>;
  iconSize?: number;
}

export function SensitiveText({
  value,
  visibleStart = 0,
  visibleEnd = 0,
  initiallyHidden = true,
  maskChar = 'X',
  textSx,
  iconSize = 17,
}: SensitiveTextProps) {
  const [isVisible, setIsVisible] = useState(!initiallyHidden);

  const getMaskedValue = () => {
    const characters = Array.from(value);

    return characters
      .map((character, index) => {
        const isVisibleStart = index < visibleStart;
        const isVisibleEnd = index >= characters.length - visibleEnd;

        if (isVisibleStart || isVisibleEnd) {
          return character;
        }

        // Preserve spaces and special characters.
        if (!/[a-zA-Z0-9]/.test(character)) {
          return character;
        }

        return maskChar;
      })
      .join('');
  };

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.5,
      }}
    >
      <Typography
        component="span"
        sx={{
          fontSize: 13,
          color: '#344054',
          ...textSx,
        }}
      >
        {isVisible ? value : getMaskedValue()}
      </Typography>

      <IconButton
        size="small"
        onClick={() => setIsVisible((previous) => !previous)}
        aria-label={isVisible ? 'Hide information' : 'Show information'}
        sx={{
          padding: '2px',
          color: '#667085',
          '&:hover': {
            backgroundColor: '#F2F4F7',
          },
        }}
      >
        {isVisible ? (
          <VisibilityOffOutlinedIcon sx={{ fontSize: iconSize }} />
        ) : (
          <VisibilityOutlinedIcon sx={{ fontSize: iconSize }} />
        )}
      </IconButton>
    </Box>
  );
}
