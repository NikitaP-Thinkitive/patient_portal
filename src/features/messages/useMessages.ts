import { useMemo, useState } from "react";
import dayjs from "dayjs";
import { mockConversations } from "./messages.mock";
import { filterConversations } from "./messages.utils";
import type {
  ClinicMember,
  Conversation,
  Message,
  MessageFilter,
} from "./messages.types";

const buildMessage = (id: string, text: string): Message => {
  const now = dayjs();
  return {
    id: `${id}-${now.valueOf()}`,
    from: "me",
    sender: "You",
    text,
    time: now.format("hh:mm A"),
    day: now.format("[Today,] dddd, MMMM D, YYYY"),
  };
};

export const useMessages = () => {
  const [conversations, setConversations] =
    useState<Conversation[]>(mockConversations);
  const [selectedId, setSelectedId] = useState<string | null>(
    mockConversations[0]?.id ?? null,
  );
  const [filter, setFilter] = useState<MessageFilter>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(
    () => filterConversations(conversations, filter, query),
    [conversations, filter, query],
  );
  const selected = conversations.find((c) => c.id === selectedId) ?? null;

  const selectConversation = (id: string) => {
    setSelectedId(id);
    // Opening a conversation marks it as read
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)),
    );
  };

  /** Appends to an existing conversation (or creates it) and moves it to the top */
  const addMessage = (id: string, text: string, create: () => Conversation) => {
    setConversations((prev) => {
      const existing = prev.find((c) => c.id === id) ?? create();
      const updated: Conversation = {
        ...existing,
        lastDate: "Today",
        messages: [...existing.messages, buildMessage(id, text)],
      };
      return [updated, ...prev.filter((c) => c.id !== id)];
    });
  };

  /** Reply inside the open conversation */
  const sendMessage = (text: string) => {
    const body = text.trim();
    if (!body || !selected) return;
    addMessage(selected.id, body, () => selected);
  };

  /** Message from the New message dialog; reuses the member's thread if there is one */
  const sendNewMessage = (
    member: ClinicMember,
    subject: string,
    body: string,
  ) => {
    addMessage(member.id, `${subject.trim()}: ${body.trim()}`, () => ({
      id: member.id,
      name: member.name,
      role: member.role,
      color: member.color,
      clinic: "Crystal Urgent Care",
      kind: "staff",
      lastDate: "Today",
      unread: 0,
      startedBy: "me",
      messages: [],
    }));
    setFilter("all");
    setQuery("");
    setSelectedId(member.id);
  };

  const hasConversation = (memberId: string) =>
    conversations.some((c) => c.id === memberId);

  return {
    conversations: visible,
    selected,
    selectedId,
    filter,
    query,
    setFilter,
    setQuery,
    selectConversation,
    sendMessage,
    sendNewMessage,
    hasConversation,
  };
};
