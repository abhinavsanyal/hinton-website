import { shortFilmChallengeContent } from "@/data/mocks/short-film-challenge";
import { SectionHeading, SectionLabel } from "@/views/short-film-challenge/section-heading";

export function ChallengePrizes() {
  return (
    <>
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
    </>
  );
}
