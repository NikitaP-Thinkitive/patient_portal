import type { ReactElement, ReactNode } from 'react';

import Tooltip from '@mui/material/Tooltip';
import type { TooltipProps } from '@mui/material/Tooltip';

export interface ToolTipProps {
  title: ReactNode;
  children: ReactElement;
  placement?: TooltipProps['placement'];
  arrow?: boolean;
  enterDelay?: number;
  leaveDelay?: number;
  disableHoverListener?: boolean;
}

export const ToolTip = ({
  title,
  children,
  placement = 'top',
  arrow = true,
  enterDelay = 300,
  leaveDelay = 100,
  disableHoverListener = false,
}: ToolTipProps) => {
  return (
    <Tooltip
      title={title}
      placement={placement}
      arrow={arrow}
      enterDelay={enterDelay}
      leaveDelay={leaveDelay}
      disableHoverListener={disableHoverListener}
      slotProps={{
        tooltip: {
          sx: {
            backgroundColor: '#202124',
            color: '#FFFFFF',
            fontSize: 12,
            fontWeight: 500,
            px: 1.5,
            py: 1,
            borderRadius: '6px',
            maxWidth: 240,
          },
        },
        arrow: {
          sx: {
            color: '#202124',
          },
        },
      }}
    >
      {children}
    </Tooltip>
  );
};
