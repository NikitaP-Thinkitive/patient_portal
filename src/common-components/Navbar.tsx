import { useState, type MouseEvent, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Avatar,
  Badge,
  Box,
  ButtonBase,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";

import {
  Activity,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardList,
  CreditCard,
  FlaskConical,
  Folder,
  House,
  LogOut,
  MessageSquare,
  Pill,
  Syringe,
  UserRound,
  Wallet,
  AlertTriangle,
  History,
} from "lucide-react";

import { useToDoCount } from "../features/forms/forms.mock";

const altimedLogo = "/assets/altimed-logo.svg";

const NAV_ITEMS = [
  { label: "Home", path: "/patient-portal/home", icon: House },
  {
    label: "Appointments",
    path: "/patient-portal/appointments",
    icon: CalendarDays,
    count: 3,
  },
  {
    label: "Messages",
    path: "/patient-portal/messages",
    icon: MessageSquare,
    count: 2,
  },
  {
    label: "Allergies",
    path: "/patient-portal/allergies",
    icon: AlertTriangle,
  },
  { label: "Medications", path: "/patient-portal/medications", icon: Pill },
  { label: "Patient History", path: "/patient-portal/history", icon: History },
  { label: "Vitals", path: "/patient-portal/vitals", icon: Activity },
  { label: "Vaccines", path: "/patient-portal/vaccines", icon: Syringe },
  {
    label: "Forms",
    path: "/patient-portal/forms",
    icon: ClipboardList,
  },
  { label: "Documents", path: "/patient-portal/documents", icon: Folder },
  { label: "Orders", path: "/patient-portal/orders", icon: FlaskConical },
  { label: "Billing", path: "/patient-portal/billing", icon: CreditCard },
  { label: "Account Info", path: "/patient-portal/account", icon: UserRound },
];

interface PatientRecord {
  id: string;
  name: string;
  initials: string;
  description: string;
  mrn?: string;
  color: string;
}

const PATIENT_RECORDS: PatientRecord[] = [
  {
    id: "marisol",
    name: "Marisol Vega (you)",
    initials: "MV",
    description: "Your own record",
    mrn: "100319",
    color: "#4267B2",
  },
  {
    id: "mateo",
    name: "Mateo Vega",
    initials: "MV",
    mrn: "100320",
    description: "Child · 10 yrs · Full access",
    color: "#E87536",
  },
  {
    id: "sofia",
    name: "Sofia Vega",
    initials: "SV",
    mrn: "100321",
    description: "Child · 15 yrs · Full access",
    color: "#D94D43",
  },
];

type NavbarProps = {
  children?: ReactNode;
};

export function Navbar({ children }: NavbarProps) {
  const formsToDo = useToDoCount();

  const location = useLocation();

  // Sidebar account dropdown
  const [accountAnchor, setAccountAnchor] = useState<HTMLElement | null>(null);

  // Patient records dropdown
  const [patientAnchor, setPatientAnchor] = useState<HTMLElement | null>(null);

  // Currently selected patient
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord>(
    PATIENT_RECORDS[0],
  );

  const closeAccountMenu = () => setAccountAnchor(null);
  const closePatientMenu = () => setPatientAnchor(null);

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`);

  const openAccountMenu = (event: MouseEvent<HTMLElement>) => {
    setAccountAnchor(event.currentTarget);
  };

  const openPatientMenu = (event: MouseEvent<HTMLElement>) => {
    setPatientAnchor(event.currentTarget);
  };

  const handlePatientSelect = (patient: PatientRecord) => {
    setSelectedPatient(patient);
    closePatientMenu();
  };

  return (
    <Box
      sx={{
        display: "flex",
        width: "100%",
        height: "100%",
        minHeight: 0,
        bgcolor: "#F7F9FC",
      }}
    >
      {/* LEFT PATIENT SIDEBAR */}
      <Box
        component="aside"
        sx={{
          width: 240,
          flex: "0 0 240px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          bgcolor: "#FFFFFF",
          borderRight: "1px solid #DCE3ED",
        }}
      >
        {/* Logo */}
        <Box
          component={Link}
          to="/patient-portal/home"
          sx={{
            px: 2.5,
            pt: 2,
            pb: 1.5,
            textDecoration: "none",
          }}
        >
          <Box
            component="img"
            src={altimedLogo}
            alt="altiMED"
            sx={{
              display: "block",
              height: 36,
              width: "auto",
            }}
          />

          <Typography
            sx={{
              mt: 0.5,
              color: "#52627A",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1.1,
              fontFamily: "Arial, sans-serif",
            }}
          >
            PATIENT PORTAL
          </Typography>
        </Box>

        {/* Menu heading */}
        <Typography
          sx={{
            px: 3,
            pt: 0.4,
            pb: 0.8,
            color: "#718096",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 1,
            fontFamily: "Arial, sans-serif",
          }}
        >
          MENU
        </Typography>

        {/* Navigation items */}
        <Box
          component="nav"
          aria-label="Patient portal"
          sx={{
            px: 1.5,
            flex: 1,
            overflowY: "auto",
          }}
        >
          {NAV_ITEMS.map((item) => {
            const { label, path, icon: Icon } = item;
            // The Forms badge follows what is still to do
            const count =
              label === "Forms" ? formsToDo || undefined : item.count;
            const active = isActive(path);

            return (
              <Box
                key={path}
                component={Link}
                to={path}
                aria-current={active ? "page" : undefined}
                sx={{
                  minHeight: 40,
                  mb: 0.25,
                  px: 1.25,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.4,
                  borderRadius: "8px",
                  color: active ? "#2455A6" : "#5E5E5F",
                  bgcolor: active ? "#EAF3FF" : "transparent",
                  textDecoration: "none",
                  fontFamily: "Arial, sans-serif",
                  fontSize: 14,
                  fontWeight: active ? 700 : 600,

                  "&:hover": {
                    bgcolor: active ? "#EAF3FF" : "#F3F6FA",
                  },
                }}
              >
                <Icon size={17} strokeWidth={1.8} />

                <Box component="span" sx={{ flex: 1 }}>
                  {label}
                </Box>

                {count !== undefined && (
                  <Box
                    sx={{
                      minWidth: 20,
                      height: 20,
                      px: 0.5,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: "10px",
                      bgcolor: "#4267B2",
                      color: "#FFFFFF",
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    {count}
                  </Box>
                )}
              </Box>
            );
          })}
        </Box>

        {/* Sidebar bottom profile */}
        <Divider sx={{ mx: 1.5 }} />

        <Box
          sx={{
            minHeight: 68,
            px: 2,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Avatar
            sx={{
              width: 34,
              height: 34,
              bgcolor: "#4267B2",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            MV
          </Avatar>

          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography
              noWrap
              sx={{
                color: "#26364D",
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              Marisol Vega
            </Typography>

            <Typography
              noWrap
              sx={{
                color: "#718096",
                fontSize: 11,
              }}
            >
              marisol.vega@example.com
            </Typography>
          </Box>

          <IconButton
            size="small"
            aria-label="Account options"
            onClick={openAccountMenu}
          >
            <LogOut size={17} strokeWidth={1.8} />
          </IconButton>

          <Menu
            anchorEl={accountAnchor}
            open={Boolean(accountAnchor)}
            onClose={closeAccountMenu}
          >
            <MenuItem onClick={closeAccountMenu}>
              <LogOut size={16} style={{ marginRight: 12 }} />
              Sign out
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {/* RIGHT CONTENT AREA */}
      <Box
        sx={{
          minWidth: 0,
          minHeight: 0,
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* TOP HEADER */}
        <Box
          component="header"
          sx={{
            height: 61,
            flex: "0 0 61px",
            px: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            bgcolor: "#FFFFFF",
            borderBottom: "1px solid #DCE3ED",
          }}
        >
          {/* PATIENT PROFILE DROPDOWN TRIGGER */}
          <ButtonBase
            onClick={openPatientMenu}
            aria-haspopup="true"
            aria-expanded={Boolean(patientAnchor)}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.1,
              px: 1,
              py: 0.5,
              border: patientAnchor
                ? "1px solid #DCE3ED"
                : "1px solid transparent",
              borderRadius: "9px",
              textAlign: "left",

              "&:hover": {
                bgcolor: "#F7F9FC",
                borderColor: "#DCE3ED",
              },
            }}
          >
            <Avatar
              sx={{
                width: 28,
                height: 28,
                bgcolor: selectedPatient.color,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {selectedPatient.initials}
            </Avatar>

            <Box>
              <Typography
                sx={{
                  color: "#26364D",
                  fontSize: 14,
                  fontWeight: 700,
                  lineHeight: 1.25,
                  fontFamily: "Arial, sans-serif",
                }}
              >
                {selectedPatient.name}
              </Typography>

              {selectedPatient.mrn && (
                <Typography
                  sx={{
                    color: "#52627A",
                    fontSize: 12,
                    lineHeight: 1.25,
                    fontFamily: "Arial, sans-serif",
                  }}
                >
                  MRN {selectedPatient.mrn}
                </Typography>
              )}
            </Box>

            <ChevronDown
              size={14}
              color="#718096"
              style={{
                transform: patientAnchor ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s ease",
              }}
            />
          </ButtonBase>

          {/* PATIENT RECORDS DROPDOWN */}
          <Menu
            anchorEl={patientAnchor}
            open={Boolean(patientAnchor)}
            onClose={closePatientMenu}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
            slotProps={{
              paper: {
                sx: {
                  mt: 0.8,
                  width: 260,
                  border: "1px solid #DCE3ED",
                  borderRadius: "10px",
                  boxShadow: "0 5px 18px rgba(25, 45, 75, 0.12)",
                  overflow: "hidden",

                  "& .MuiMenuItem-root": {
                    minHeight: 49,
                    px: 1.5,
                    py: 0.75,
                    gap: 1.2,
                    whiteSpace: "normal",
                    fontFamily: "Arial, sans-serif",

                    "&:hover": {
                      bgcolor: "#F3F6FA",
                    },
                  },
                },
              },
            }}
          >
            {/* Dropdown heading */}
            <Box sx={{ px: 2, pt: 1.5, pb: 0.8 }}>
              <Typography
                sx={{
                  color: "#52627A",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 0.8,
                  fontFamily: "Arial, sans-serif",
                }}
              >
                VIEW RECORDS FOR
              </Typography>
            </Box>

            {/* Patient records */}
            {PATIENT_RECORDS.map((patient) => {
              const selected = selectedPatient.id === patient.id;

              return (
                <MenuItem
                  key={patient.id}
                  selected={selected}
                  onClick={() => handlePatientSelect(patient)}
                  sx={{
                    bgcolor: selected ? "#F7F9FC" : "#FFFFFF",

                    "&.Mui-selected": {
                      bgcolor: "#F7F9FC",
                    },

                    "&.Mui-selected:hover": {
                      bgcolor: "#EDF3FA",
                    },
                  }}
                >
                  <Avatar
                    sx={{
                      width: 25,
                      height: 25,
                      bgcolor: patient.color,
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    {patient.initials}
                  </Avatar>

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                      sx={{
                        color: "#26364D",
                        fontSize: 13,
                        fontWeight: 700,
                        lineHeight: 1.3,
                        fontFamily: "Arial, sans-serif",
                      }}
                    >
                      {patient.name}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#52627A",
                        fontSize: 11,
                        lineHeight: 1.3,
                        fontFamily: "Arial, sans-serif",
                      }}
                    >
                      {patient.description}
                    </Typography>
                  </Box>

                  {selected && (
                    <Check size={17} color="#52627A" strokeWidth={1.8} />
                  )}
                </MenuItem>
              );
            })}
          </Menu>

          {/* RIGHT HEADER ACTIONS */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            {/* Due amount */}
            <Box
              sx={{
                height: 40,
                px: 1.2,
                display: "flex",
                alignItems: "center",
                gap: 1,
                border: "1px solid #DCE3ED",
                borderRadius: "8px",
                bgcolor: "#FFFFFF",
              }}
            >
              <Wallet size={18} color="#E87500" />

              <Box>
                <Typography
                  sx={{
                    color: "#52627A",
                    fontSize: 12,
                    lineHeight: 1.2,
                  }}
                >
                  Due now
                </Typography>

                <Typography
                  sx={{
                    color: "#26364D",
                    fontSize: 14,
                    fontWeight: 700,
                    lineHeight: 1.2,
                  }}
                >
                  $25.00
                </Typography>
              </Box>
            </Box>

            {/* Notifications */}
            <IconButton
              aria-label="Notifications"
              size="small"
              sx={{
                width: 40,
                height: 40,
                border: "1px solid #DCE3ED",
                borderRadius: "8px",
                color: "#4267B2",
              }}
            >
              <Badge variant="dot" color="primary">
                <Bell size={18} strokeWidth={1.8} />
              </Badge>
            </IconButton>
          </Box>
        </Box>

        {/* MAIN PAGE CONTENT */}
        <Box
          component="main"
          sx={{
            flex: 1,
            minHeight: 0,
            minWidth: 0,
            overflow: "auto",
            p: 3,
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
