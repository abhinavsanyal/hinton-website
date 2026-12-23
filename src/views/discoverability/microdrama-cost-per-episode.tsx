import { EditorialShell } from "@/components/blog/editorial-shell";
import {
  createDiscoverabilityDraftMetadata,
  DiscoverabilityBreadcrumbJsonLd,
  DiscoverabilityDraftNotice,
  DiscoverabilityFaqJsonLd,
  type FaqItem,
} from "@/views/discoverability/shared";
import Link from "next/link";

const pageTitle = "How much does a vertical microdrama episode cost?";
const pagePath = "/microdrama-cost-per-episode";

const faqs: FaqItem[] = [
  {
    question: "What is the working Hinton rate for microdrama production?",
    answer:
      "The team-confirmed working rate is ₹20,000 per finished minute. The page remains a draft until the commercial terms are approved for publication.",
  },
  {
    question: "How do you calculate the cost of one episode?",
    answer:
      "Multiply the approved finished runtime of the episode in minutes by the per-finished-minute rate. The episode duration must be agreed before a per-episode amount can be quoted.",
  },
  {
    question: "How much would a 60-episode season cost?",
    answer:
      "The total depends on the average finished runtime. For illustration only, 60 episodes at one finished minute each equal 60 finished minutes; at ₹20,000 per minute, the arithmetic is ₹12,00,000 before any separately agreed items or applicable taxes.",
  },
  {
    question: "Can Hinton deliver multilingual versions?",
    answer:
      "Hinton's microdrama service can include multilingual versions. Languages, dubbing, on-screen performance changes and delivery formats should be scoped and quoted for the project.",
  },
];

export const metadata = createDiscoverabilityDraftMetadata({
  title: "Vertical Microdrama Cost per Episode | Hinton Studios",
  description:
    "See how vertical microdrama pricing is calculated per finished minute, what determines an episode quote and how to estimate a 60-episode season.",
  path: pagePath,
});

export function MicrodramaCostPerEpisodeView() {
  return (
    <EditorialShell title={pageTitle} kicker="Vertical microdrama pricing">
      <DiscoverabilityDraftNotice reason="The ₹20,000 per-finished-minute rate is team-confirmed, but it has not been approved for public pricing. This page uses an illustrative one-minute episode example and remains noindex until the rate, tax treatment and commercial scope are approved." />
      <p className="editorial-lede">
        The current team-confirmed working rate for vertical microdrama production
        is ₹20,000 per finished minute. An episode quote depends on its approved
        final runtime, so the per-episode amount should be calculated only after
        the episode duration is agreed.
      </p>
      <DiscoverabilityFaqJsonLd faqs={faqs} />
      <DiscoverabilityBreadcrumbJsonLd title={pageTitle} path={pagePath} />

      <article className="editorial-prose">
        <h2>How episode pricing is calculated</h2>
        <p>
          Episode price = approved finished runtime in minutes × ₹20,000. The rate
          applies to the finished episode, not the number of prompts, generations
          or raw production minutes.
        </p>
        <p>
          For example, a two-minute finished episode would calculate to ₹40,000
          using the working rate. This is arithmetic based on the stated rate, not
          a project quote. The final quote must confirm the scope, revisions,
          languages, formats, taxes and delivery schedule.
        </p>

        <h2>A worked 60-episode season example</h2>
        <p>
          A 60-episode season with an average finished runtime of one minute per
          episode contains 60 finished minutes. At the working rate of ₹20,000 per
          minute, the illustrative production total is ₹12,00,000 before any
          separately agreed items or applicable taxes.
        </p>
        <p>
          A season with a different average episode length should be calculated
          using the same formula. The example does not assume that every series
          uses one-minute episodes.
        </p>

        <h2>What affects the final scope</h2>
        <p>
          Episode runtime, story and character requirements, environments,
          continuity, language versions, sound and music, platform specifications
          and review rounds all need to be defined in the brief. A pilot episode
          can help establish the visual standard and production requirements
          before the full season is scheduled.
        </p>

        <h2>Production capacity and format</h2>
        <p>
          Hinton's team has stated a production capacity of 300–500 finished
          minutes per month. Actual availability for a particular season depends
          on the production schedule, complexity, approvals and agreed delivery
          batches. Episodes are planned for mobile-first 9:16 viewing.
        </p>

        <h2>Languages and delivery</h2>
        <p>
          Multilingual versions can be scoped for the target platforms and
          audiences. The brief should distinguish an audio-only language version
          from a version that needs new on-screen performance or edited visuals,
          because the work involved can differ.
        </p>

        <h2>Request a microdrama estimate</h2>
        <p>
          Share the episode count, target runtime, language list, platform,
          reference material and expected delivery schedule. Hinton can review
          the complete scope and confirm the price in writing.
        </p>
        <p>
          Read more about <Link href="/services/vertical-micro-dramas">Hinton's vertical microdrama production service</Link>.
        </p>

        <h2>Questions buyers ask</h2>
        {faqs.map((faq) => (
          <section key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </section>
        ))}
      </article>
    </EditorialShell>
  );
}
