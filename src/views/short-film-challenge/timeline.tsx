import { shortFilmChallengeContent, type ShortFilmChallengePhase } from "@/data/mocks/short-film-challenge";
import { SectionHeading } from "@/views/short-film-challenge/section-heading";

export interface ChallengeTimelineProps {
  phase: ShortFilmChallengePhase;
}

const timelineDescriptions: Record<ShortFilmChallengePhase, string> = {
  upcoming: "The Season 1 schedule, from public launch through the final award announcements.",
  open: "Submissions close on 25 December. Jury review and the winner announcements follow the entry window.",
  judging: "Submissions have closed. The jury and verification window is scheduled for 26–31 December, followed by the winner and Craft Award reveals.",
  results: "The winner announcements are being revealed across 1–4 January 2027.",
  complete: "The full Season 1 schedule, from public launch through the final Craft Award announcement.",
};

const timelineTitles: Record<ShortFilmChallengePhase, string> = {
  upcoming: "The dates that shape the season.",
  open: "The dates that shape the season.",
  judging: "What happens next.",
  results: "Meet the Season 1 milestones.",
  complete: "Season 1, from launch to final awards.",
};

export function ChallengeTimeline({ phase }: ChallengeTimelineProps) {
  return (
    <section id="timeline" aria-labelledby="timeline-title" className="bg-white/5 px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Season 1 calendar"
          title={timelineTitles[phase]}
          description={timelineDescriptions[phase]}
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
