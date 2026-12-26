import Image from "next/image";
import Link from "next/link";

import { shortFilmChallengeContent, type ShortFilmChallengePhase } from "@/data/mocks/short-film-challenge";
import { homeContent } from "@/data/mocks/home";
import { socialLinks } from "@/data/social-links";
import { SiteHeader } from "@/views/home/site-header";

export interface ShortFilmChallengeHeroProps {
  phase: ShortFilmChallengePhase;
}

export function ShortFilmChallengeHero({ phase }: ShortFilmChallengeHeroProps) {
  const phaseContent = shortFilmChallengeContent.status[phase];
  const instagram = socialLinks.find((social) => social.name === "Instagram");
  const phaseHref = phase === "judging" ? "#timeline" : phase === "open" ? "#requirements" : "/work";
  const phaseActionIsExternal = phase === "results";

  return (
    <>
      <SiteHeader nav={homeContent.nav} logo={homeContent.logo} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-btn focus:bg-white focus:px-4 focus:py-3 focus:text-black">
        Skip to content
      </a>
      <section aria-labelledby="challenge-title" className="relative isolate border-b border-white/10 px-6 pb-20 pt-36 sm:px-10 sm:pb-28 sm:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-12 -z-10 size-96 rounded-full bg-accent/15 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                Hinton Studios · {shortFilmChallengeContent.season}
              </span>
              <span className="rounded-full bg-accent/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-light" aria-live="polite">
                {phaseContent.label}
              </span>
            </div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-white/50">
              {shortFilmChallengeContent.tagline}
            </p>
            <h1 id="challenge-title" className="max-w-4xl text-5xl font-medium leading-[1.02] tracking-[-0.055em] sm:text-7xl xl:text-8xl">
              One film.
              <span className="block text-accent">One feeling.</span>
              <span className="block">A chance to be discovered.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
              {shortFilmChallengeContent.introduction}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-6 text-white/55">{phaseContent.detail}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              {phaseActionIsExternal && instagram ? (
                <a href={instagram.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white">
                  {phaseContent.action} ↗
                </a>
              ) : (
                <Link href={phaseHref} className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white">
                  {phaseContent.action} ↗
                </Link>
              )}
              <Link href="#prizes" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:border-white/60">
                Explore the prizes
              </Link>
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.17em] text-white/45">
              Original stories · AI-made or AI-assisted · Pan India
            </p>
          </div>
          <figure className="relative mx-auto w-full max-w-2xl">
            <div className="relative aspect-[4/5] overflow-hidden rounded-card border border-white/15 bg-white/5 sm:aspect-[5/4]">
              <Image
                src={shortFilmChallengeContent.heroPoster}
                alt="A still from the Hinton Studios showreel"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                <figcaption>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">The studio behind the challenge</p>
                  <p className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">Human direction. AI execution.</p>
                </figcaption>
                <a href={shortFilmChallengeContent.showreelUrl} target="_blank" rel="noopener noreferrer" aria-label="Watch the Hinton Studios showreel on YouTube" className="grid size-14 shrink-0 place-items-center rounded-full border border-white/60 bg-black/40 text-lg text-white">
                  ▶
                </a>
              </div>
            </div>
            <p className="mt-3 text-right text-xs uppercase tracking-[0.16em] text-white/40">Hinton Studios · Bengaluru, India</p>
          </figure>
        </div>
      </section>
      <section aria-label="Challenge highlights" className="border-b border-white/10 px-6 py-7 sm:px-10">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
          {shortFilmChallengeContent.highlights.map((item) => (
            <div key={item.value} className="border-l border-white/20 pl-4">
              <dt className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{item.value}</dt>
              <dd className="mt-1 text-xs leading-5 text-white/50 sm:text-sm">{item.label}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
