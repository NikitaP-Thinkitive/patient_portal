import type { ClinicMember, Conversation } from "./messages.types";

const CLINIC = "Crystal Urgent Care";

export const mockConversations: Conversation[] = [
  {
    id: "reyes",
    color: "#E6533E",
    name: "Dr. Daniel Reyes",
    role: "Family Medicine & Urgent Care",
    clinic: CLINIC,
    kind: "provider",
    lastDate: "09/18/2026",
    unread: 1,
    startedBy: "them",
    messages: [
      {
        id: "reyes-1",
        from: "them",
        sender: "Dr. Daniel Reyes",
        text: "Checking in after your urgent care visit on 2 September. How is your throat now?",
        time: "08:50 AM",
        day: "Friday 09/18/2026",
      },
      {
        id: "reyes-2",
        from: "me",
        sender: "You",
        text: "Still sore, to be honest. Should I be seen again?",
        time: "10:40 AM",
        day: "Friday 09/18/2026",
      },
      {
        id: "reyes-3",
        from: "them",
        sender: "Dr. Daniel Reyes",
        text: "Thanks for letting me know. I have booked you a recheck with me on Monday at 2:30 PM. If you get a fever over 38.5 °C or trouble swallowing before then, come straight to urgent care.",
        time: "11:15 AM",
        day: "Friday 09/18/2026",
      },
    ],
  },
  {
    id: "okafor",
    color: "#B01787",
    name: "Dr. Amara Okafor",
    role: "Family Medicine & Urgent Care",
    clinic: CLINIC,
    kind: "provider",
    lastDate: "09/17/2026",
    unread: 1,
    startedBy: "them",
    messages: [
      {
        id: "okafor-1",
        from: "them",
        sender: "Dr. Amara Okafor",
        text: "Your metabolic panel is back and everything is in range.",
        time: "09:05 AM",
        day: "Thursday 09/17/2026",
      },
    ],
  },
  {
    id: "kaur",
    color: "#E8892B",
    name: "Rhea Kaur",
    role: "Reception",
    clinic: CLINIC,
    kind: "staff",
    lastDate: "09/15/2026",
    unread: 0,
    startedBy: "me",
    messages: [
      {
        id: "kaur-1",
        from: "me",
        sender: "You",
        text: "Should I bring my vaccination record to my appointment?",
        time: "01:20 PM",
        day: "Tuesday 09/15/2026",
      },
      {
        id: "kaur-2",
        from: "them",
        sender: "Rhea Kaur",
        text: "Yes, please bring it. Arrive 10 minutes early to check in.",
        time: "02:05 PM",
        day: "Tuesday 09/15/2026",
      },
    ],
  },
  {
    id: "brant",
    color: "#C77A2E",
    name: "Dr. Nadia Brant",
    role: "Chiropractic",
    clinic: CLINIC,
    kind: "provider",
    lastDate: "09/08/2026",
    unread: 0,
    startedBy: "them",
    messages: [
      {
        id: "brant-1",
        from: "them",
        sender: "Dr. Nadia Brant",
        text: "How is your lower back feeling after last week's adjustment?",
        time: "09:30 AM",
        day: "Tuesday 09/08/2026",
      },
      {
        id: "brant-2",
        from: "me",
        sender: "You",
        text: "Much better, thank you. See you on the 28th.",
        time: "10:12 AM",
        day: "Tuesday 09/08/2026",
      },
    ],
  },
];

/** Clinic team shown in the New message recipient list. `id` matches an existing conversation id when there is one. */
export const clinicTeam: ClinicMember[] = [
  { id: "sharma", name: "Anaya Sharma", role: "Nurse", color: "#B01787" },
  {
    id: "whitfield",
    name: "Jordan Whitfield",
    role: "Triage nurse",
    color: "#E6533E",
  },
  { id: "kaur", name: "Rhea Kaur", role: "Reception", color: "#E8892B" },
  { id: "ford", name: "Valerie Ford", role: "Reception", color: "#B01787" },
];
