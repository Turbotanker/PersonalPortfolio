import Link from "next/link";
import type { SiteConfig } from "@/lib/content";

const navLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/education", label: "Education" },
  { href: "/security-research", label: "Security Research" },
  { href: "/interests", label: "Interests" },
  { href: "/chat", label: "Ask me" },
] as const;

export function SiteHeader({ site }: { site: SiteConfig }) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-background/80 backdrop-blur-md dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:flex-nowrap sm:gap-6">
        <Link
          href="/"
          className="font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          {site.displayName}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400 sm:flex-nowrap">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="rounded-full px-2 py-1 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
