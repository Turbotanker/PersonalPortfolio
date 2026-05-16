import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";

const MAX_MESSAGES = 32;
const MAX_MESSAGE_CHARS = 6_000;

export type IncomingMessage = {
  role: "user" | "assistant";
  content: string;
};

function normalizeRole(role: unknown): role is IncomingMessage["role"] {
  return role === "user" || role === "assistant";
}

/** Turn client payloads into bounded OpenAI messages (user/assistant only). */
export function sanitizeMessages(body: unknown):
  | { ok: true; messages: IncomingMessage[] }
  | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid JSON payload." };
  }
  const msgs = (body as { messages?: unknown }).messages;
  if (!Array.isArray(msgs) || msgs.length === 0) {
    return { ok: false, error: "`messages` must be a non-empty array." };
  }
  if (msgs.length > MAX_MESSAGES) {
    return {
      ok: false,
      error: `Too many turns in memory (max ${MAX_MESSAGES}). Refresh to reset.`,
    };
  }

  const cleaned: IncomingMessage[] = [];

  for (const item of msgs) {
    if (!item || typeof item !== "object") {
      continue;
    }
    const role = (item as { role?: unknown }).role;
    const rawContent = (item as { content?: unknown }).content;
    const content =
      typeof rawContent === "string" ? rawContent : String(rawContent ?? "");
    const trimmed = content.trim();

    if (!normalizeRole(role) || trimmed.length === 0) continue;
    if (trimmed.length > MAX_MESSAGE_CHARS) {
      return {
        ok: false,
        error: `Message too long (${MAX_MESSAGE_CHARS} character cap per turn).`,
      };
    }

    cleaned.push({ role, content: trimmed });
  }

  if (cleaned.length === 0) {
    return { ok: false, error: "No valid conversational turns detected." };
  }

  if (cleaned[cleaned.length - 1].role !== "user") {
    return { ok: false, error: "Last message must be from the visitor." };
  }

  return { ok: true, messages: cleaned };
}

export function toOpenAIMessages(messages: IncomingMessage[]): ChatCompletionMessageParam[] {
  return messages.map((m) =>
    m.role === "assistant"
      ? { role: "assistant", content: m.content }
      : { role: "user", content: m.content },
  );
}
