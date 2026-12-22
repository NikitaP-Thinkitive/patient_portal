import { useState } from "react";
import { Box, Snackbar, Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

import { StatusTabs } from "../../common-components/StatusTabs";

import { PersonalDetailsPage } from "./components/PersonalDetailsPage";
import { CoveragePage } from "./components/CoveragePage";
import { EmergencyContactsPage } from "./components/EmergencyContactsPage";
import { FamilyAccessPage } from "./components/FamilyAccessPage";
import { PasswordPage } from "./components/PasswordPage";
import { InviteCaregiverDrawer } from "./components/InviteCaregiverDrawer";

import { accountStyles as s } from "./accountInfo.styles";

type AccountTab = "personal" | "coverage" | "emergency" | "family" | "password";

const accountTabOptions = [
  { value: "personal", label: "Personal details" },
  { value: "coverage", label: "Coverage" },
  { value: "emergency", label: "Emergency contacts" },
  { value: "family", label: "Family & access" },
  { value: "password", label: "Password" },
];

function tabFromPath(path: string): AccountTab {
  if (path.includes("coverage")) return "coverage";
  if (path.includes("emergency")) return "emergency";
  if (path.includes("family")) return "family";
  if (path.includes("password")) return "password";

  return "personal";
}

export default function AccountInfoPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const tab = tabFromPath(location.pathname);

  const edit = location.pathname.includes("settings-edit");
  const emergencyAdd = location.pathname.includes("settings-emergency-add");
  const invite = location.pathname.includes("settings-family-invite");

  const [toast, setToast] = useState("");

  const go = (path: string) => navigate(path);

  const handleTabChange = (selectedTab: string) => {
    const paths: Record<AccountTab, string> = {
      personal: "/patient-portal/settings",
      coverage: "/patient-portal/settings-coverage",
      emergency: "/patient-portal/settings-emergency",
      family: "/patient-portal/settings-family",
      password: "/patient-portal/settings-password",
    };

    navigate(paths[selectedTab as AccountTab]);
  };

  const closeEmergency = () => go("/patient-portal/settings-emergency");

  const closeInvite = () => go("/patient-portal/settings-family");

  return (
    <Box sx={s.page}>
      <Typography sx={s.heading}>Account Info</Typography>

      {/* Account information tabs */}
      <Box sx={s.tabs}>
        <StatusTabs
          value={tab}
          options={accountTabOptions}
          onChange={handleTabChange}
        />
      </Box>

      {/* Personal details */}
      {tab === "personal" && (
        <PersonalDetailsPage
          editing={edit}
          onEdit={() => go("/patient-portal/settings-edit")}
          onDone={() => go("/patient-portal/settings")}
        />
      )}

      {/* Coverage */}
      {tab === "coverage" && (
        <CoveragePage
          onUpload={() => go("/patient-portal/documents-upload-card")}
        />
      )}

      {/* Emergency contacts */}
      {tab === "emergency" && (
        <EmergencyContactsPage
          addOpen={emergencyAdd}
          onAddOpenChange={(open) =>
            open
              ? go("/patient-portal/settings-emergency-add")
              : closeEmergency()
          }
        />
      )}

      {/* Family access */}
      {tab === "family" && (
        <FamilyAccessPage
          onInvite={() => go("/patient-portal/settings-family-invite")}
        />
      )}

      {/* Password */}
      {tab === "password" && <PasswordPage />}

      {/* Invite caregiver drawer */}
      <InviteCaregiverDrawer
        open={invite}
        onClose={closeInvite}
        onSend={() => {
          setToast("Caregiver invitation sent.");
          closeInvite();
        }}
      />

      {/* Notification */}
      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={3500}
        onClose={() => setToast("")}
        message={toast}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      />
    </Box>
  );
}
