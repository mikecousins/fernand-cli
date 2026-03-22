export interface Conversation {
  id: number;
  agent_id: number | null;
  channel_id: number | null;
  contact_id: number;
  subject: string;
  status: "OPENED" | "CLOSED" | "SPAM" | "SNOOZED";
  snooze_until: string | null;
  last_update: string;
  cursor: string | null;
  tags: number[];
  recipients: Recipient[];
}

export interface Recipient {
  id: number;
  contact_id: number;
  kind: "to" | "cc" | "bcc" | "from" | "reply-to";
  conversation_id: number;
}

export interface ConversationList {
  data: Conversation[];
  cursor: string | null;
}

export interface Message {
  id: string;
  conversation_id: number;
  type: "MESSAGE";
  timestamp: string;
  way: "IN" | "OUT";
  status: "DRAFT" | "PENDING" | "SENT" | "RECEIVED" | "BOUNCED" | "SPAM" | "ERROR";
  source: "EMAIL" | "CHAT";
  agent_id: number | null;
  contact_id: number | null;
  message: string;
  attachments: Attachment[];
  download_url: string | null;
  unsubscribe_url: string | null;
  language: string | null;
  is_read: boolean;
  is_automated: boolean;
  delay: number;
  last_event: MessageEvent | null;
  actions: unknown[];
}

export interface Attachment {
  id: number;
  name: string;
  url: string;
  type: string;
  size: number;
  uuid: string;
}

export interface MessageEvent {
  event: string;
  error_code: string | null;
  reason: string | null;
  received_at: string;
}

export interface ConversationNote {
  id: string;
  conversation_id: number;
  type: "NOTE";
  message: string;
  created: string;
  timestamp: string;
  agent_id: number | null;
  actions: unknown[];
  edited_at: string | null;
}

export interface ConversationEvent {
  id: string;
  conversation_id: number;
  type: "EVENT";
  timestamp: string;
  event: string;
  agent_id: number | null;
  details: unknown;
  target_id: number | null;
}

export type TimelineItem = Message | ConversationNote | ConversationEvent;

export interface Tag {
  id: number;
  name: string;
  slug: string;
  color: string;
}

export interface Contact {
  id: number;
  email: string;
  name: string | null;
}

export interface Agent {
  id: number;
  email: string;
  name: string;
}
