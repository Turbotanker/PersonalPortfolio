import type { Metadata } from "next";
import Image from "next/image";
import { ButtonAnchor } from "@/components/ui/ButtonLink";
import { getInterests, getSiteConfig } from "@/lib/content";
import { cardAccentClass, projectAccentByIndex } from "@/lib/accents";

export const metadata: Metadata = {
  title: "Interests",
  description:
    "Hobbies and personality beyond work—acoustic guitar, doodle art, and creative outlets.",
};

export default function InterestsPage() {
  const { intro, items } = getInterests();
  const site = getSiteConfig();

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-14 md:py-20">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-[0.2em] text-muted">{site.displayName}</p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Interests & personality
        </h1>
        <p className="max-w-2xl text-base text-muted">{intro}</p>
        <p className="max-w-2xl text-sm text-muted">
          Editable in{" "}
          <code className="rounded-md bg-coral-soft px-1.5 py-0.5 text-foreground">
            content/interests.json
          </code>
          .
        </p>
      </header>

      <ul className="grid gap-6">
        {items.map((item, index) => {
          const accent = projectAccentByIndex(index);
          return (
            <li key={item.slug} className={cardAccentClass(accent)}>
              <div>
                <p className="text-xs uppercase tracking-wide text-muted">{item.slug}</p>
                <h2 className="text-2xl font-semibold">{item.title}</h2>
              </div>
              <p className="mt-4 text-base text-foreground/90">{item.summary}</p>

              <ul className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li
                    key={`${item.slug}-${tag}`}
                    className="rounded-full bg-amber-soft/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-foreground dark:bg-amber-soft/30"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <ul className="mt-4 space-y-2">
                {item.highlights.map((highlight) => (
                  <li key={`${item.slug}-${highlight}`} className="flex gap-2 text-foreground/90">
                    <span className="bullet-coral mt-2 flex-none" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {item.gallery && item.gallery.length > 0 ? (
                <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                  {item.gallery.map((image) => (
                    <li
                      key={`${item.slug}-${image.src}`}
                      className="overflow-hidden rounded-2xl border border-foreground/10 bg-background shadow-sm"
                    >
                      <div className="relative aspect-[3/4] w-full">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, 240px"
                          className="object-contain object-center p-1"
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}

              {item.links && item.links.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-3">
                  {item.links.map((link) => (
                    <ButtonAnchor
                      key={`${item.slug}-${link.href}`}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                    </ButtonAnchor>
                  ))}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
