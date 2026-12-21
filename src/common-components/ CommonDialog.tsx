import type { ReactNode } from 'react';
import type { Theme } from '@mui/material';
import type { SystemStyleObject } from '@mui/system';

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Box,
} from '@mui/material';

import CloseIcon from '@mui/icons-material/Close';

export interface CommonDialogProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  actions?: ReactNode;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  paperSx?: SystemStyleObject<Theme>;
  titleSx?: SystemStyleObject<Theme>;
  contentSx?: SystemStyleObject<Theme>;
  actionsSx?: SystemStyleObject<Theme>;
  contentDividers?: boolean;
  /** Extra styles for the close (X) button, e.g. to make it a bordered square */
  closeButtonSx?: SystemStyleObject<Theme>;
}

export const CommonDialog = ({
  open,
  onClose,
  title,
  description,
  children,
  actions,
  maxWidth = 'sm',
  fullWidth = true,
  paperSx,
  titleSx,
  contentSx,
  actionsSx,
  contentDividers = true,
  closeButtonSx,
}: CommonDialogProps) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      aria-labelledby="common-dialog-title"
      aria-describedby={description ? 'common-dialog-description' : undefined}
      slotProps={{
        paper: {
          sx: {
            borderRadius: 2,
            p: 1,
            ...paperSx,
          },
        },
      }}
    >
      <DialogTitle
        id="common-dialog-title"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2,
          pt: 2,
          pb: 1,
          ...titleSx,
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          {typeof title === 'string' ? (
            <Typography
              sx={{
                fontSize: 18,
                fontWeight: 600,
                color: '#202124',
              }}
            >
              {title}
            </Typography>
          ) : (
            title
          )}

          {description && (
            <Typography
              id="common-dialog-description"
              sx={{
                fontSize: 13,
                color: '#667085',
                mt: 0.5,
              }}
            >
              {description}
            </Typography>
          )}
        </Box>

        <IconButton
          onClick={onClose}
          size="small"
          aria-label="Close dialog"
          sx={{
            color: '#667085',
            ml: 1,
            flexShrink: 0,
            '&:hover': {
              backgroundColor: '#F2F4F7',
            },
            ...closeButtonSx,
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent
        dividers={contentDividers}
        sx={{
          px: 2,
          py: 2.5,
          borderColor: '#E5E7EB',
          ...contentSx,
        }}
      >
        {children}
      </DialogContent>

      {actions && (
        <DialogActions
          sx={{
            px: 2,
            py: 1,
            gap: 1,
            flexShrink: 0,
            borderTop: '1px solid #E5EAF1',
            ...actionsSx,
          }}
        >
          {actions}
        </DialogActions>
      )}
    </Dialog>
  );
};
