export type Accent = "coral" | "amber" | "violet";

export const homeCardAccents: Record<string, Accent> = {
  "/projects": "coral",
  "/experience": "amber",
  "/education": "violet",
  "/interests": "coral",
};

export function cardAccentClass(accent: Accent): string {
  const map: Record<Accent, string> = {
    coral: "card-accent card-accent-coral",
    amber: "card-accent card-accent-amber",
    violet: "card-accent card-accent-violet",
  };
  return map[accent];
}

export function projectAccentByIndex(index: number): Accent {
  const cycle: Accent[] = ["coral", "amber", "violet"];
  return cycle[index % cycle.length];
}

export function experienceDotClass(index: number): string {
  return index % 2 === 0 ? "timeline-dot-coral" : "timeline-dot-amber";
}

export function experienceBulletClass(index: number): string {
  return index % 2 === 0 ? "bullet-coral" : "bullet-amber";
}
