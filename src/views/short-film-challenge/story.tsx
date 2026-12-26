import { shortFilmChallengeContent } from "@/data/mocks/short-film-challenge";
import { SectionHeading, SectionLabel } from "@/views/short-film-challenge/section-heading";

export function ChallengeStory() {
  return (
    <>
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
    </>
  );
}
