import { useState } from "react";
import { clinicTeam } from "./messages.mock";
import type { ClinicMember, NewMessageStep } from "./messages.types";

/** State for the New message dialog: pick a recipient, then write the message */
export const useNewMessage = () => {
  const [open, setOpen] = useState(false);
  const [recipient, setRecipient] = useState<ClinicMember | null>(null);
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const step: NewMessageStep = recipient ? "compose" : "recipient";
  const q = search.trim().toLowerCase();
  const members = clinicTeam.filter(
    (m) =>
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q),
  );
  const canSend = Boolean(recipient && subject.trim() && body.trim());

  const reset = () => {
    setRecipient(null);
    setSearch("");
    setSubject("");
    setBody("");
  };

  return {
    open,
    step,
    recipient,
    members,
    teamSize: clinicTeam.length,
    search,
    subject,
    body,
    canSend,
    setSearch,
    setSubject,
    setBody,
    openDialog: () => setOpen(true),
    closeDialog: () => {
      setOpen(false);
      reset();
    },
    pickRecipient: setRecipient,
    changeRecipient: () => setRecipient(null),
  };
};
