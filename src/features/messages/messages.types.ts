export type ConversationKind = "provider" | "staff";
export type MessageFilter = "all" | ConversationKind;

export interface Message {
  id: string;
  from: "them" | "me";
  sender: string;
  text: string;
  time: string;
  day: string;
}

export interface Conversation {
  id: string;
  name: string;
  role: string;
  clinic: string;
  color: string;
  kind: ConversationKind;
  lastDate: string;
  unread: number;
  startedBy: "them" | "me";
  messages: Message[];
}

export interface MessageDay {
  day: string;
  messages: Message[];
}

export interface ClinicMember {
  id: string;
  name: string;
  role: string;
  color: string;
}

export type NewMessageStep = "recipient" | "compose";
