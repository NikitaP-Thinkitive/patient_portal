import { useNavigate } from "react-router-dom";
import { StatusTabs } from "../../../common-components/StatusTabs";
export type AccountTab =
  "personal" | "coverage" | "emergency" | "family" | "password";
const tabs = [
  { value: "personal", label: "Personal details" },
  { value: "coverage", label: "Coverage" },
  { value: "emergency", label: "Emergency contacts" },
  { value: "family", label: "Family & access" },
  { value: "password", label: "Password" },
];
export function AccountTabs({ value }: { value: AccountTab }) {
  const nav = useNavigate();
  return (
    <StatusTabs
      value={value}
      options={tabs}
      onChange={(v) =>
        nav(
          v === "personal"
            ? "/patient-portal/settings"
            : `/patient-portal/settings-${v === "emergency" ? "emergency" : v}`,
        )
      }
    />
  );
}
