import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { shortFilmChallengeContent, getShortFilmChallengePhase } from "@/data/mocks/short-film-challenge";
import { homeContent } from "@/data/mocks/home";
import { socialLinks } from "@/data/social-links";
import { SiteHeader } from "@/views/home/site-header";
import { SeoFooter } from "@/views/home/seo-footer";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";
import { siteConfig } from "@/lib/site";

export const shortFilmChallengeMetadata = generateMetadata({
  title: "Hinton Short Film Challenge — Season 1",
  description:
    "Discover. Create. Compete. Get discovered. Explore the Hinton Studios Short Film Challenge, its ₹1,00,000 prize pool, judging approach and creator opportunities.",
  url: "/short-film-challenge",
});

const pageUrl = siteConfig.url + "/short-film-challenge";

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-accent">{children}</p>;
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <header className="mb-10 max-w-3xl">
      <SectionLabel>{eyebrow}</SectionLabel>
      <h2 className="text-3xl font-medium leading-tight tracking-[-0.04em] text-white sm:text-5xl">{title}</h2>
      {description && <p className="mt-5 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">{description}</p>}
    </header>
  );
}

export function ShortFilmChallengeView() {
  const phase = getShortFilmChallengePhase();
  const phaseContent = shortFilmChallengeContent.status[phase];
  const instagram = socialLinks.find((social) => social.name === "Instagram");
  const phaseHref = phase === "judging" ? "#timeline" : phase === "open" ? "#requirements" : "/work";
  const phaseActionIsExternal = phase === "results";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        name: shortFilmChallengeContent.name,
        description: shortFilmChallengeContent.introduction,
        url: pageUrl,
        isPartOf: { "@id": siteConfig.url + "/#website" },
        about: { "@id": siteConfig.url + "/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: shortFilmChallengeContent.name, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: shortFilmChallengeContent.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <SiteHeader nav={homeContent.nav} logo={homeContent.logo} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-btn focus:bg-white focus:px-4 focus:py-3 focus:text-black">
        Skip to content
      </a>
      <main id="main" className="overflow-hidden bg-black text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />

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

        <section id="why" aria-labelledby="why-title" className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <SectionLabel>The work comes first</SectionLabel>
            <h2 id="why-title" className="max-w-xl text-4xl font-medium leading-[1.08] tracking-[-0.045em] sm:text-6xl">
              Not a popularity contest. A chance to be seen for your craft.
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-6">
            <p className="text-lg leading-8 text-white/70">
              The challenge is designed to put original filmmaking in front of people who make films. The jury looks at the work itself — not the size of a creator's audience.
            </p>
            <blockquote className="border-l-2 border-accent pl-6 text-2xl font-medium leading-snug tracking-tight text-white sm:text-3xl">
              A strong film can open a door. The process behind it can show who should walk through.
            </blockquote>
            <p className="text-sm leading-7 text-white/50">
              Film scoring determines the prize results. A separate look at role, workflow and reliability helps Hinton identify creators who may fit future production briefs.
            </p>
          </div>
        </section>

        <section id="prizes" aria-labelledby="prizes-title" className="bg-white/5 px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="The prize pool"
              title="₹1,00,000. Three winning films."
              description="Recognition for the stories that stay with the jury — and a chance to put your work in front of a working filmmaking studio."
            />
            <div className="grid gap-4 md:grid-cols-3">
              {shortFilmChallengeContent.prizes.map((prize, index) => (
                <article key={prize.place} className={index === 0 ? "rounded-card border border-accent bg-accent p-7 text-white sm:p-9" : "rounded-card border border-white/10 bg-black/50 p-7 text-white sm:p-9"}>
                  <p className={index === 0 ? "text-xs font-semibold uppercase tracking-[0.2em] text-white/75" : "text-xs font-semibold uppercase tracking-[0.2em] text-white/45"}>{prize.place}</p>
                  <p className="mt-8 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">{prize.amount}</p>
                  <p className={index === 0 ? "mt-5 text-sm text-white/75" : "mt-5 text-sm text-white/50"}>Winner reveal · {prize.reveal}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-xs leading-6 text-white/40">
              Cash prizes are subject to identity and rights verification and applicable tax requirements.
            </p>
          </div>
        </section>

        <section aria-labelledby="craft-title" className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <SectionLabel>More ways to be recognised</SectionLabel>
              <h2 id="craft-title" className="text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl">
                Great craft deserves its own spotlight.
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-white/60">
                A film is made from many disciplines. The Craft Awards recognise standout contributions beyond the overall winners.
              </p>
              <p className="mt-6 text-sm font-semibold text-accent-light">Each Craft Award recipient receives an invitation to a Hinton paid brief sprint.</p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-card border border-white/10 bg-white/10 sm:grid-cols-2">
              {shortFilmChallengeContent.craftAwards.map((award, index) => (
                <article key={award.title} className="bg-black p-7 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Craft Award 0{index + 1}</p>
                  <h3 className="mt-6 text-2xl font-medium tracking-tight">{award.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/55">{award.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="journey" aria-labelledby="journey-title" className="bg-white/5 px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="From film to opportunity"
              title="Four steps. One bigger opportunity."
              description="The challenge is the beginning of a discovery process: the film shows the creative instinct, and the process helps reveal the filmmaker behind it."
            />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {shortFilmChallengeContent.journey.map((step) => (
                <li key={step.number} className="rounded-card border border-white/10 bg-black p-6 sm:p-7">
                  <p className="text-sm font-semibold tracking-[0.2em] text-accent">{step.number}</p>
                  <h3 className="mt-8 text-2xl font-medium tracking-tight">{step.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/55">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="judging" aria-labelledby="judging-title" className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28">
          <SectionHeading
            eyebrow="How the work is evaluated"
            title="First the film. Then the filmmaker."
            description="The jury considers the film on its own merits. Hinton separately looks at the creator's role and process when identifying people for future briefs."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {shortFilmChallengeContent.judgingPrinciples.map((principle, index) => (
              <article key={principle.title} className="flex gap-5 rounded-card border border-white/10 p-6 sm:p-8">
                <span aria-hidden="true" className="text-sm font-semibold text-accent">0{index + 1}</span>
                <div>
                  <h3 className="text-xl font-medium">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/55">{principle.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-4 rounded-card border border-white/10 bg-white/5 p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Film score</p>
              <h3 className="mt-3 text-2xl font-medium">Decides the prizes.</h3>
              <p className="mt-3 text-sm leading-7 text-white/55">The jury evaluates the storytelling and filmmaking in the submitted film. Likes and public view counts do not decide the winners.</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Talent evaluation</p>
              <h3 className="mt-3 text-2xl font-medium">Informs future invitations.</h3>
              <p className="mt-3 text-sm leading-7 text-white/55">For shortlisted creators, Hinton may review process evidence, contribution, craft depth and communication separately from the prize ranking.</p>
            </div>
          </div>
        </section>

        <section id="timeline" aria-labelledby="timeline-title" className="bg-white/5 px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Season 1 calendar"
              title="The dates that shape the season."
              description="Submissions have closed. The remaining milestones take the challenge from jury review to the winner and Craft Award announcements."
            />
            <ol className="grid gap-0 border-t border-white/15 md:grid-cols-2">
              {shortFilmChallengeContent.timeline.map((item, index) => (
                <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-white/15 py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
                  <span className="pt-1 text-sm font-semibold text-accent">0{index + 1}</span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/45">{item.date}</p>
                    <h3 className="mt-2 text-xl font-medium">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/55">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="requirements" aria-labelledby="requirements-title" className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <SectionLabel>The entry brief</SectionLabel>
            <h2 id="requirements-title" className="text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl">
              Original work. Clear credits. Your creative voice.
            </h2>
            <p className="mt-6 text-base leading-7 text-white/60">
              Season 1 welcomed original AI-generated or AI-assisted films, with creators responsible for the rights and disclosures behind their work.
            </p>
            <p className="mt-6 text-sm leading-7 text-white/45">{shortFilmChallengeContent.rightsNote}</p>
          </div>
          <div>
            <ul className="space-y-4">
              {shortFilmChallengeContent.entryRequirements.map((requirement) => (
                <li key={requirement} className="flex gap-3 border-b border-white/10 pb-4 text-sm leading-6 text-white/75">
                  <span aria-hidden="true" className="text-accent">✳</span>
                  <span>{requirement}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="bg-white/5 px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <SectionLabel>Good to know</SectionLabel>
              <h2 id="faq-title" className="text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl">A few things creators ask.</h2>
            </div>
            <div className="divide-y divide-white/15 border-y border-white/15">
              {shortFilmChallengeContent.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-medium text-white marker:hidden">
                    {faq.question}
                    <span aria-hidden="true" className="text-xl text-accent group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-3xl pt-4 text-sm leading-7 text-white/60">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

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
      </main>
      <SeoFooter />
    </>
  );
}
