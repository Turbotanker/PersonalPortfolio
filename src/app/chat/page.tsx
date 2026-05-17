import type { Metadata } from "next";
import { CareerChat } from "@/components/CareerChat";
import { getSiteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ask me",
  description: "Questions about my projects, experience, education, and interests.",
};

export default function ChatPage() {
  const site = getSiteConfig();

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-14 md:py-20">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          {site.displayName}
        </p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Ask me anything
        </h1>
        <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
          About my projects, internships, coursework, or hobbies—based on what I have shared here.
        </p>
      </header>

      <CareerChat displayName={site.displayName} />
    </section>
  );
}
