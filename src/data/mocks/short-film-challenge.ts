export type ShortFilmChallengePhase = "upcoming" | "open" | "judging" | "results" | "complete";

export const shortFilmChallengeContent = {
  name: "Hinton Short Film Challenge",
  season: "Season 1",
  tagline: "Discover. Create. Compete. Get Discovered.",
  headline: "One film. One feeling. A chance to be discovered.",
  introduction:
    "An India-wide challenge for original short films made with AI or shaped with AI in the creative process. Bring a point of view. Make every frame count.",
  heroPoster: "/assets/posters/outro-horizontal.jpg",
  showreelUrl: "https://youtu.be/Vm56S7-wYHQ",
  prizePool: "₹1,00,000",
  prizes: [
    { place: "1st Prize", amount: "₹50,000", reveal: "1 January 2027" },
    { place: "2nd Prize", amount: "₹30,000", reveal: "2 January 2027" },
    { place: "3rd Prize", amount: "₹20,000", reveal: "3 January 2027" },
  ],
  highlights: [
    { value: "Pan India", label: "Open to creators across India" },
    { value: "Free", label: "No entry fee" },
    { value: "18+", label: "Open to adult creators" },
    { value: "Solo or team", label: "Make it independently or together" },
  ],
  status: {
    upcoming: {
      label: "Season 1 is about to begin",
      detail: "Get ready to bring an original story to the screen.",
      action: "Explore Hinton's work",
    },
    open: {
      label: "Submissions are open",
      detail: "Create your film and review the entry requirements before submitting.",
      action: "Review the entry requirements",
    },
    judging: {
      label: "Submissions closed",
      detail: "The published jury and verification window is 26–31 December 2026. Results and prize reveals begin on 1 January 2027.",
      action: "See the results timeline",
    },
    results: {
      label: "Season 1 results are being revealed",
      detail: "Follow the winner and Craft Award announcements from 1–4 January 2027.",
      action: "Follow Hinton for the reveals",
    },
    complete: {
      label: "Season 1 is complete",
      detail: "Stay connected with Hinton for future creative briefs and creator opportunities.",
      action: "Explore Hinton's work",
    },
  },
  craftAwards: [
    { title: "Best Editing", description: "For the choices that give a story its pace, shape and clarity." },
    { title: "Best Sound Design", description: "For sound that deepens the world and makes every moment land." },
    { title: "Best AI Craft", description: "For thoughtful, skilful use of AI in service of the film." },
    { title: "Best Visuals", description: "For distinctive visual direction, composition and execution." },
  ],
  journey: [
    {
      number: "01",
      title: "Make us feel.",
      description: "Create an original short film with AI-generated or AI-assisted filmmaking. The story and creative decisions should be yours.",
    },
    {
      number: "02",
      title: "Put your work forward.",
      description: "Entries were submitted with a viewing link, synopsis, credits, AI-tool disclosure and a short workflow note.",
    },
    {
      number: "03",
      title: "Show how you made it.",
      description: "Shortlisted creators may be asked for a brief process walkthrough or supporting evidence. The finished film matters, and so does the craft behind it.",
    },
    {
      number: "04",
      title: "Get discovered.",
      description: "Prize winners, Craft Award recipients and other standout creators may be considered for paid briefs and Hinton's opt-in Creator Network.",
    },
  ],
  judgingPrinciples: [
    { title: "Story and feeling", description: "A clear point of view, originality and an emotional response that stays with the viewer." },
    { title: "Direction and immersion", description: "Performances, pacing and visual choices that keep the audience inside the story." },
    { title: "Visual and AI craft", description: "Intentional composition, lighting, continuity and creative problem-solving." },
    { title: "Editing and sound", description: "Rhythm, transitions, dialogue and sound that work together as one film." },
  ],
  timeline: [
    { date: "5 December 2026", title: "Public launch", detail: "Season 1 opens to creators across India." },
    { date: "25 December 2026", title: "Submissions close", detail: "The entry window closes at 11:59 PM IST." },
    { date: "26–31 December 2026", title: "Jury and verification", detail: "Eligibility checks, film reviews, process verification and final moderation." },
    { date: "1 January 2027", title: "1st Prize reveal", detail: "Results and the first winner announcement." },
    { date: "2 January 2027", title: "2nd Prize reveal", detail: "The second winner is announced." },
    { date: "3 January 2027", title: "3rd Prize reveal", detail: "The third winner is announced." },
    { date: "4 January 2027", title: "Craft Awards", detail: "Editing, sound design, AI craft and visuals awards; Creator Network opt-in opens." },
  ],
  entryRequirements: [
    "Open across India; free to enter.",
    "Entrants must be 18 or older. Individuals and teams may participate.",
    "Original AI-generated or AI-assisted filmmaking, with human-led storytelling.",
    "Any language is welcome; non-English films require English subtitles.",
    "Up to two films per person or team.",
    "Disclose the AI tools, third-party assets, music and licences used.",
  ],
  rightsNote:
    "Creators retain ownership of their films. Hinton's permission to showcase an entry, and any separate commercial use, are governed by the official rules and any additional written agreement.",
  opportunityNote:
    "Winning or participating does not guarantee employment. Craft Award recipients receive a paid-sprint invitation; other creators may be considered through a separate, opt-in selection process.",
  faqs: [
    {
      question: "Who could enter Season 1?",
      answer: "The challenge was open across India to creators aged 18 or older, entering individually or as a team.",
    },
    {
      question: "Did a film have to be made entirely with AI?",
      answer: "No. AI-generated and AI-assisted films were both eligible. The brief emphasised original, human-led storytelling and asked creators to disclose the tools and third-party assets they used.",
    },
    {
      question: "Could creators submit in a language other than English?",
      answer: "Yes. Films could be in any language. Non-English entries required English subtitles.",
    },
    {
      question: "Did social-media views decide the winners?",
      answer: "No. Likes and views did not determine the cash-prize winners. The films were evaluated by the jury against the challenge criteria.",
    },
    {
      question: "Did winning guarantee a job at Hinton?",
      answer: "No. Participation and prizes did not guarantee employment. Selected creators could be invited to paid briefs or considered for Hinton's Creator Network through a separate process.",
    },
    {
      question: "Who owns the submitted film?",
      answer: "Creators retain ownership. Hinton's showcase permission and any separate commercial use are governed by the official rules and written agreements.",
    },
  ],
  // The source materials disagree on the runtime (60 seconds versus 1–3 minutes).
  // Keep this unset until the final public rule is confirmed; do not render a guess.
  durationLimit: null as string | null,
} as const;

const PHASE_DATES = {
  launch: new Date("2026-12-05T00:00:00+05:30").getTime(),
  close: new Date("2026-12-25T23:59:59+05:30").getTime(),
  judgingEnd: new Date("2026-12-31T23:59:59+05:30").getTime(),
  revealEnd: new Date("2027-01-04T23:59:59+05:30").getTime(),
};

export function getShortFilmChallengePhase(now: Date = new Date()): ShortFilmChallengePhase {
  const timestamp = now.getTime();

  if (timestamp < PHASE_DATES.launch) return "upcoming";
  if (timestamp <= PHASE_DATES.close) return "open";
  if (timestamp <= PHASE_DATES.judgingEnd) return "judging";
  if (timestamp <= PHASE_DATES.revealEnd) return "results";
  return "complete";
}
