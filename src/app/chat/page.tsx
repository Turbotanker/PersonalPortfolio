import type { Metadata } from "next";
import { CareerChat } from "@/components/CareerChat";
import { getSiteConfig } from "@/lib/content";
import { isRatelimitConfigured } from "@/lib/ratelimit";

export const metadata: Metadata = {
  title: "Career chat",
  description:
    "Interactive assistant constrained to PROFILE.md and authored JSON—not the broader web.",
};

function RateLimitBadge() {
  const enabled = isRatelimitConfigured();
  return (
    <p className="text-sm text-zinc-600 dark:text-zinc-400">
      Abuse protection:{" "}
      <span className="font-semibold text-foreground">
        {enabled
          ? "Upstash-backed sliding limits (hourly)."
          : "local/dev mode—configure Upstash Redis to enable production throttling."}
      </span>
    </p>
  );
}

export default function ChatPage() {
  const site = getSiteConfig();

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-14 md:py-20">
      <header className="space-y-4">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          {site.displayName}
        </p>
        <div className="space-y-2">
          <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Grounded career Q&amp;A
          </h1>
          <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
            Streams OpenAI completions with PROFILE + authored JSON inlined into the assistant
            system prompt—no browsing, retrieval, or tool calls unless you extend the codebase.
          </p>
        </div>
        <RateLimitBadge />
      </header>

      <CareerChat />
    </section>
  );
}
