import { useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';

import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Avatar,
  Typography,
  Menu,
  MenuItem,
  Divider,
  IconButton,
} from '@mui/material';

import {
  LayoutGrid,
  Calendar,
  UserRound,
  CornerDownRight,
  MessageCircle,
  BriefcaseBusiness,
  Settings,
  Bell,
  ChevronDown,
  ChevronUp,
  CircleDollarSign,
  ChartNoAxesCombined,
  History,
  LogOut,
} from 'lucide-react';

const altimedLogo = '/assets/altimed-logo.svg';

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/', icon: LayoutGrid },
  { label: 'Scheduling', path: '/scheduling', icon: Calendar },
  { label: 'Patients', path: '/patients', icon: UserRound },
  { label: 'Referral', path: '/referral', icon: CornerDownRight },
  { label: 'Communications', path: '/communications', icon: MessageCircle },
  { label: 'Settings', path: '/settings', icon: Settings },
];

const ADMIN_ITEMS = [
  { label: 'Billing', path: '/billing', icon: CircleDollarSign },
  { label: 'Reports', path: '/reports', icon: ChartNoAxesCombined },
  { label: 'Audit log', path: '/audit-log', icon: History },
];

export function Navbar() {
  const location = useLocation();

  const [adminAnchor, setAdminAnchor] = useState<HTMLElement | null>(null);
  const [accountAnchor, setAccountAnchor] = useState<HTMLElement | null>(null);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const isAdminActive = ADMIN_ITEMS.some((item) => isActive(item.path));

  const handleAdminOpen = (event: MouseEvent<HTMLElement>) => {
    setAdminAnchor(event.currentTarget);
  };

  const handleAccountOpen = (event: MouseEvent<HTMLElement>) => {
    setAccountAnchor(event.currentTarget);
  };

  const closeAdminMenu = () => setAdminAnchor(null);
  const closeAccountMenu = () => setAccountAnchor(null);

  const navButtonStyles = (active: boolean) => ({
    minWidth: 'auto',
    height: 34,
    px: 1.25,
    borderRadius: '6px',
    whiteSpace: 'nowrap',
    flexShrink: 0,
    color: active ? '#2455A6' : '#35445A',
    bgcolor: active ? '#DCEAFF' : 'transparent',
    fontSize: 14,
    fontWeight: active ? 600 : 500,
    textTransform: 'none' as const,

    '& .MuiButton-startIcon': {
      mr: 0.8,
      ml: 0,
      '& svg': {
        width: 16,
        height: 16,
        strokeWidth: 1.8,
      },
    },

    '&:hover': {
      bgcolor: active ? '#DCEAFF' : '#F3F6FA',
    },
  });

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: '#FFFFFF',
        color: '#26364D',
        borderBottom: '1px solid #DCE3ED',
        zIndex: 1200,
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          minHeight: '61px !important',
          height: 61,
          px: 2,
          gap: 2,
        }}
      >
        <Box
          component={Link}
          to="/"
          sx={{
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
            mr: 1,
          }}
        >
          <Box component="img" src={altimedLogo} alt="altiMED" sx={{ height: 34, width: 'auto' }} />
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 0.5,
            flex: 1,
            minWidth: 0,
            overflowX: 'auto',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': {
              display: 'none',
            },
          }}
        >
          {NAV_ITEMS.slice(0, 5).map((item) => {
            const active = isActive(item.path);
            const Icon = item.icon;

            return (
              <Button
                key={item.path}
                component={Link}
                to={item.path}
                startIcon={<Icon />}
                sx={navButtonStyles(active)}
              >
                {item.label}
              </Button>
            );
          })}

          <Button
            onClick={handleAdminOpen}
            startIcon={<BriefcaseBusiness />}
            endIcon={
              adminAnchor ? (
                <ChevronUp size={15} strokeWidth={1.8} />
              ) : (
                <ChevronDown size={15} strokeWidth={1.8} />
              )
            }
            aria-haspopup="true"
            aria-expanded={Boolean(adminAnchor)}
            sx={{
              ...navButtonStyles(isAdminActive),

              '& .MuiButton-endIcon': {
                ml: 0.4,
                mr: 0,
              },
            }}
          >
            Administrative
          </Button>

          <Menu
            anchorEl={adminAnchor}
            open={Boolean(adminAnchor)}
            onClose={closeAdminMenu}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'left',
            }}
            slotProps={{
              paper: {
                sx: {
                  mt: 0.5,
                  minWidth: 200,
                  border: '1px solid #E1E7EF',
                  borderRadius: '8px',
                  boxShadow: '0 5px 18px rgba(25, 45, 75, 0.12)',

                  '& .MuiMenuItem-root': {
                    minHeight: 34,
                    gap: 1.2,
                    px: 2,
                    fontSize: 14,
                    color: '#40516A',

                    '& svg': {
                      width: 16,
                      height: 16,
                      strokeWidth: 1.8,
                    },

                    '&.Mui-selected': {
                      bgcolor: '#EDF4FF',
                      color: '#2455A6',
                    },
                  },
                },
              },
            }}
          >
            {ADMIN_ITEMS.map((item) => {
              const Icon = item.icon;

              return (
                <MenuItem
                  key={item.path}
                  component={Link}
                  to={item.path}
                  selected={isActive(item.path)}
                  onClick={closeAdminMenu}
                >
                  <Icon />
                  {item.label}
                </MenuItem>
              );
            })}
          </Menu>

          {(() => {
            const settingsItem = NAV_ITEMS[5];
            const Icon = settingsItem.icon;

            return (
              <Button
                component={Link}
                to={settingsItem.path}
                startIcon={<Icon />}
                sx={navButtonStyles(isActive(settingsItem.path))}
              >
                {settingsItem.label}
              </Button>
            );
          })()}
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 2,
            flexShrink: 0,
          }}
        >
          <IconButton
            size="small"
            aria-label="Notifications"
            sx={{
              color: '#52627A',
              p: 0.75,
            }}
          >
            <Bell size={18} strokeWidth={1.8} />
          </IconButton>

          <Box
            onClick={handleAccountOpen}
            aria-haspopup="true"
            aria-expanded={Boolean(accountAnchor)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.8,
              cursor: 'pointer',

              '&:hover': {
                opacity: 0.8,
              },
            }}
          >
            <Avatar
              sx={{
                width: 28,
                height: 28,
                bgcolor: '#4267B2',
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              JD
            </Avatar>

            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  lineHeight: 1.3,
                  color: '#26364D',
                }}
              >
                John Doe
              </Typography>

              <Typography
                sx={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#315C9E',
                  lineHeight: 1.3,
                }}
              >
                Provider admin
              </Typography>
            </Box>

            <ChevronDown size={14} strokeWidth={1.8} color="#718096" />
          </Box>

          <Menu
            anchorEl={accountAnchor}
            open={Boolean(accountAnchor)}
            onClose={closeAccountMenu}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          >
            <Box sx={{ px: 2, py: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                John Doe
              </Typography>

              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Crystal Urgent Care, Calgary
              </Typography>
            </Box>

            <Divider />

            <MenuItem onClick={closeAccountMenu}>
              <LogOut size={16} strokeWidth={1.8} style={{ marginRight: 12 }} />
              Sign out
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
