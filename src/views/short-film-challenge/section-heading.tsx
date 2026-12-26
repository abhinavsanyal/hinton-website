import type { ReactNode } from "react";

export interface SectionLabelProps {
  children: ReactNode;
}

export function SectionLabel({ children }: SectionLabelProps) {
  return <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-accent">{children}</p>;
}

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <header className="mb-10 max-w-3xl">
      <SectionLabel>{eyebrow}</SectionLabel>
      <h2 className="text-3xl font-medium leading-tight tracking-[-0.04em] text-white sm:text-5xl">{title}</h2>
      {description && <p className="mt-5 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">{description}</p>}
    </header>
  );
}
