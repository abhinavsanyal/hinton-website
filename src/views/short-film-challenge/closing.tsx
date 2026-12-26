import Link from "next/link";

import { socialLinks } from "@/data/social-links";
import { shortFilmChallengeContent } from "@/data/mocks/short-film-challenge";

export function ChallengeClosing() {
  const instagram = socialLinks.find((social) => social.name === "Instagram");

  return (
    <section aria-labelledby="closing-title" className="px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-7xl rounded-card border border-white/10 bg-accent px-7 py-12 sm:px-12 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">Hinton Studios · Short Film Challenge</p>
        <h2 id="closing-title" className="mt-6 max-w-4xl text-4xl font-medium leading-[1.08] tracking-[-0.05em] sm:text-6xl">
          The season may end. The next story is yours to make.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-white/80">
          Stay close to Hinton for future creative briefs, filmmaker spotlights and opportunities to work with the studio.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          {instagram && (
            <a href={instagram.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white">
              Follow Hinton on Instagram ↗
            </a>
          )}
          <Link href="/work" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white">
            Explore Hinton's work
          </Link>
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-6 text-white/70">{shortFilmChallengeContent.opportunityNote}</p>
      </div>
    </section>
  );
}
