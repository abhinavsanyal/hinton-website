import { shortFilmChallengeContent } from "@/data/mocks/short-film-challenge";
import { SectionHeading } from "@/views/short-film-challenge/section-heading";

export function ChallengeJudging() {
  return (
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
  );
}
