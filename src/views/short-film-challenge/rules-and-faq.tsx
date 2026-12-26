import { shortFilmChallengeContent } from "@/data/mocks/short-film-challenge";
import { SectionLabel } from "@/views/short-film-challenge/section-heading";

export function ChallengeRequirements() {
  return (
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
  );
}

export function ChallengeFAQ() {
  return (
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
  );
}
