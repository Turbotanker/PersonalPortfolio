import type { SiteConfig } from "@/lib/content";

export function SiteFooter({ site }: { site: SiteConfig }) {
  return (
    <footer className="border-t border-zinc-200/80 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-4 py-10 text-sm text-zinc-600 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <p>{site.tagline}</p>
        <ul className="flex flex-wrap gap-4">
          {site.contactLinks.map((link) => (
            <li key={`${link.label}-${link.href}`}>
              <a
                href={link.href}
                className="font-medium underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
