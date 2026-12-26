import { shortFilmChallengeContent } from "@/data/mocks/short-film-challenge";
import { SectionHeading } from "@/views/short-film-challenge/section-heading";

export function ChallengeTimeline() {
  return (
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
  );
}
