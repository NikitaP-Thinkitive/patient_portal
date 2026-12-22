import type {
  Conversation,
  Message,
  MessageDay,
  MessageFilter,
} from "./messages.types";

export const filterConversations = (
  conversations: Conversation[],
  filter: MessageFilter,
  query: string,
) => {
  const q = query.trim().toLowerCase();
  return conversations.filter((c) => {
    if (filter !== "all" && c.kind !== filter) return false;
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q) ||
      c.messages.some((m) => m.text.toLowerCase().includes(q))
    );
  });
};

/** One-line preview; outgoing messages are prefixed with "You: " */
export const getPreview = (conversation: Conversation) => {
  const last = conversation.messages[conversation.messages.length - 1];
  if (!last) return "";
  return last.from === "me" ? `You: ${last.text}` : last.text;
};

/** Groups consecutive messages that share the same day heading */
export const groupByDay = (messages: Message[]): MessageDay[] =>
  messages.reduce<MessageDay[]>((groups, message) => {
    const current = groups[groups.length - 1];
    if (current && current.day === message.day) {
      current.messages.push(message);
    } else {
      groups.push({ day: message.day, messages: [message] });
    }
    return groups;
  }, []);
