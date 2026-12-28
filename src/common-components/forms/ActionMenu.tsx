import { useState, type ReactNode } from 'react';

import {
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  ListSubheader,
} from '@mui/material';

import MoreVertIcon from '@mui/icons-material/MoreVert';

export interface ActionMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  danger?: boolean;
  dividerBefore?: boolean;
}

export interface CommonActionMenuProps {
  items: ActionMenuItem[];
  onAction: (actionId: string) => void;
  ariaLabel?: string;
  fontSize?: number;
  /** Optional heading above the items; the items are indented under it */
  title?: string;
}

export const ActionMenu = ({
  items,
  onAction,
  ariaLabel = 'Open actions menu',
  fontSize,
  title,
}: CommonActionMenuProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleAction = (actionId: string) => {
    handleClose();
    onAction(actionId);
  };

  return (
    <>
      <IconButton
        size="small"
        onClick={handleOpen}
        aria-label={ariaLabel}
        aria-controls={open ? 'common-action-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        sx={{
          width: 26,
          height: 28,
          p: 0.25,
          color: '#344054',
          borderRadius: 1,
          '& .MuiSvgIcon-root': { fontSize: 18 },
        }}
      >
        <MoreVertIcon />
      </IconButton>

      <Menu
        id="common-action-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        slotProps={{
          paper: {
            sx: {
              minWidth: title ? 212 : 210,
              borderRadius: 2,
              boxShadow: '0px 4px 16px rgba(0,0,0,0.12)',
            },
          },
        }}
      >
        {title && (
          <ListSubheader
            sx={{
              px: 1.5,
              fontSize: 11,
              lineHeight: '28px',
              letterSpacing: 0.5,
              textTransform: 'uppercase',
            }}
          >
            {title}
          </ListSubheader>
        )}

        {items.map((item) => (
          <MenuItem
            key={item.id}
            disabled={item.disabled}
            onClick={() => handleAction(item.id)}
            sx={{
              py: 1,
              px: 2,
              ...(item.dividerBefore && {
                borderTop: '1px solid #EAECF0',
                mt: 0.5,
                pt: 1.25,
              }),
              ...(title && { pl: 4, '& .MuiListItemText-primary': { fontWeight: 600 } }),
              color: item.danger ? 'error.main' : 'text.primary',
              '&:hover': {
                backgroundColor: item.danger ? 'error.lighter' : 'action.hover',
              },
            }}
          >
            {item.icon && (
              <ListItemIcon
                sx={{
                  minWidth: 34,
                  color: item.danger ? 'error.main' : 'text.secondary',
                }}
              >
                {item.icon}
              </ListItemIcon>
            )}

            <ListItemText primary={item.label} slotProps={{ primary: { sx: { fontSize } } }} />
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
