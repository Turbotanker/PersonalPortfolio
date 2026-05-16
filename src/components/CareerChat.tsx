"use client";

import { FormEvent, useState } from "react";

type VisibleMessage = {
  role: "user" | "assistant";
  content: string;
};

const starterPrompts = [
  "Summarize internships and timelines.",
  "What technologies show up repeatedly on this site?",
  "How did education reinforce project work?",
] as const;

export function CareerChat() {
  const [thread, setThread] = useState<VisibleMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function sendMessage(prompt: string) {
    const trimmed = prompt.trim();
    if (!trimmed || busy) return;

    const rollbackSnapshot = thread;
    const nextPayload: VisibleMessage[] = [...rollbackSnapshot, { role: "user", content: trimmed }];

    setBusy(true);
    setError(null);
    setDraft("");
    setThread([...nextPayload, { role: "assistant", content: "" }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextPayload }),
      });

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error("Streaming body unavailable in this browser.");
      }

      if (!response.ok) {
        let message = await response.text();
        try {
          const parsed = JSON.parse(message);
          message = typeof parsed?.error === "string" ? parsed.error : message;
        } catch {
          message = message || `Request failed with status ${response.status}`;
        }
        throw new Error(message);
      }

      const decoder = new TextDecoder();
      let accumulator = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        accumulator += decoder.decode(value, { stream: true });
        const snapshot = accumulator;

        setThread(() => [...nextPayload, { role: "assistant", content: snapshot }]);
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unexpected error while contacting the assistant.";
      setError(message);
      setThread(rollbackSnapshot);
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await sendMessage(draft);
  }

  const lastPlaceholderEmpty =
    busy && thread.length > 0 && thread[thread.length - 1].role === "assistant"
      ? thread[thread.length - 1].content === ""
      : false;

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-emerald-200/70 bg-emerald-50/60 p-4 text-sm leading-relaxed text-emerald-950 dark:border-emerald-900/70 dark:bg-emerald-950/30 dark:text-emerald-100">
        Ask questions strictly about what appears in PROFILE.md plus the JSON manifests this site renders.
        The assistant refuses to hallucinate unpublished employer details—but always cross-check narrative pages.
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Try a prompt</p>
        <div className="flex flex-wrap gap-2">
          {starterPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={busy}
              onClick={() => void sendMessage(prompt)}
              className="rounded-full border border-zinc-200 px-3 py-1 text-sm font-medium text-zinc-700 transition hover:border-transparent hover:bg-zinc-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-100 dark:hover:text-zinc-900"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {thread.length === 0 ? (
          <p className="text-sm italic text-zinc-500 dark:text-zinc-400">
            No transcripts yet — pick a starter question or compose your own.
          </p>
        ) : null}

        {thread.map((message, index) => {
          const awaitingFirstToken =
            lastPlaceholderEmpty &&
            index === thread.length - 1 &&
            message.role === "assistant" &&
            message.content === "";

          return (
            <article
              key={`${message.role}-${index}-${message.content.length}`}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[min(700px,100%)] rounded-3xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                  message.role === "user"
                    ? "bg-foreground text-background"
                    : "border border-zinc-200 bg-white text-zinc-900 dark:border-zinc-900 dark:bg-white/[0.04] dark:text-zinc-100"
                }`}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-opacity-70">
                  {message.role === "user" ? "Visitor" : "Assistant"}
                </p>
                {awaitingFirstToken ? (
                  <div className="mt-3 space-y-2">
                    <div className="h-3 w-full animate-pulse rounded-full bg-zinc-100 dark:bg-white/15" />
                    <div className="h-3 w-2/3 animate-pulse rounded-full bg-zinc-100 dark:bg-white/15" />
                  </div>
                ) : (
                  <p className="mt-2 whitespace-pre-wrap">{message.content}</p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-100">
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300" htmlFor="chat-input">
          Message
        </label>
        <textarea
          id="chat-input"
          name="message"
          rows={4}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          disabled={busy}
          placeholder="Skills, timelines, tooling, internships, coursework—anything documented on-site."
          className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-inner outline-none transition focus:border-zinc-900 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-200"
        />
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={busy || draft.trim().length === 0}
            className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-zinc-200"
          >
            {busy ? "Streaming…" : "Send"}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              setThread([]);
              setError(null);
            }}
            className="text-sm font-medium text-zinc-600 underline-offset-4 hover:text-foreground hover:underline disabled:cursor-not-allowed disabled:text-zinc-400 dark:text-zinc-400"
          >
            Clear transcript
          </button>
        </div>
      </form>
    </div>
  );
}
