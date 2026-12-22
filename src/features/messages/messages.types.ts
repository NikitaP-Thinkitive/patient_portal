export type ConversationKind = "provider" | "staff";
export type MessageFilter = "all" | ConversationKind;

export interface Message {
  id: string;
  /** "them" = provider/staff (incoming), "me" = the patient (outgoing) */
  from: "them" | "me";
  sender: string;
  text: string;
  time: string;
  /** Day heading shown above the message, e.g. "Friday 09/18/2026" */
  day: string;
}

export interface Conversation {
  id: string;
  name: string;
  role: string;
  clinic: string;
  /** Avatar background colour */
  color: string;
  kind: ConversationKind;
  /** Date of the last message, MM/DD/YYYY */
  lastDate: string;
  unread: number;
  /** Who started the thread; drives the info banner */
  startedBy: "them" | "me";
  messages: Message[];
}

export interface MessageDay {
  day: string;
  messages: Message[];
}

/** A person on the clinic team who can be messaged */
export interface ClinicMember {
  id: string;
  name: string;
  role: string;
  color: string;
}

export type NewMessageStep = "recipient" | "compose";
