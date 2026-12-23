import { EditorialShell } from "@/components/blog/editorial-shell";
import {
  createDiscoverabilityDraftMetadata,
  DiscoverabilityBreadcrumbJsonLd,
  DiscoverabilityDraftNotice,
  DiscoverabilityFaqJsonLd,
  type FaqItem,
} from "@/views/discoverability/shared";
import Link from "next/link";

const pageTitle = "What does AI film production cost in India?";
const pagePath = "/ai-video-production-cost";

const faqs: FaqItem[] = [
  {
    question: "Is AI film production priced per project or per finished minute?",
    answer:
      "The current working draft uses a per-finished-minute range. The final quote depends on the approved runtime and production scope.",
  },
  {
    question: "What does the working rate include?",
    answer:
      "The draft scope includes script or screenplay development, visual development, storyboarding, AI-led production, voice and sound work, editing, colour and final delivery. Exact inclusions must be confirmed in the written scope.",
  },
  {
    question: "Are dubbing and additional revision rounds included?",
    answer:
      "The working draft treats dubbing and additional revision rounds beyond the included review round as separately quoted work.",
  },
  {
    question: "Who owns the finished film?",
    answer:
      "The current draft states that rights in the finished film and any character created for it transfer to the client after full payment. This term requires final contract confirmation.",
  },
];

export const metadata = createDiscoverabilityDraftMetadata({
  title: "AI Film Production Cost in India | Hinton Studios",
  description:
    "Understand AI film production pricing by finished minute, what a production scope can include, what changes the quote and how timelines are planned.",
  path: pagePath,
});

export function AiVideoProductionCostView() {
  return (
    <EditorialShell title={pageTitle} kicker="AI film production cost">
      <DiscoverabilityDraftNotice reason="The ₹70,000–₹1,00,000 per-finished-minute range and the associated commercial terms are included from the working plan for review only. Confirm the current rate, GST treatment, inclusions and contract terms before removing noindex or publishing this page." />
      <p className="editorial-lede">
        The working pricing draft places AI film production at ₹70,000–₹1,00,000 per
        finished minute for brand films, television commercials, product films and
        animation. The final amount depends on the approved runtime and scope.
      </p>
      <DiscoverabilityFaqJsonLd faqs={faqs} />
      <DiscoverabilityBreadcrumbJsonLd title={pageTitle} path={pagePath} />

      <article className="editorial-prose">
        <h2>What a finished minute can include</h2>
        <p>
          A production brief can combine screenplay development or adaptation,
          storyboarding, previsualisation, character and world design, AI-led
          cinematography, voice performance, music, sound design, editing, colour
          grading and final mastering. The project proposal should state exactly
          which of these elements are included.
        </p>
        <ul>
          <li>Script development or adaptation from an approved script or book.</li>
          <li>Storyboards, previsualisation, character references and world design.</li>
          <li>Human-directed AI production, editing, colour and finishing.</li>
          <li>Voice, original music, sound design and final mastering where scoped.</li>
          <li>Agreed delivery masters and one review round, if confirmed in the quote.</li>
        </ul>

        <h2>What may be quoted separately</h2>
        <p>
          The current working copy treats additional revision rounds, changes to an
          approved script after the first cut, dubbing and language versions as
          separately scoped work. Usage rights, likeness licensing, third-party
          music and travel requirements should be itemised in the written proposal
          rather than assumed.
        </p>

        <h2>What changes the production cost</h2>
        <p>
          The approved film runtime is the primary pricing unit in the working
          model. The amount can also change with script readiness, character count,
          the complexity of the visual world, the number of shots and the level of
          manual correction or compositing required.
        </p>

        <h2>Indicative production planning</h2>
        <p>
          The working plan uses approximately three days for a three-minute sample
          and approximately 45 days for a 90-minute film. These are planning
          references, not guaranteed delivery dates. A project schedule should be
          confirmed in writing after the script, approvals and deliverables are
          agreed.
        </p>

        <h2>Rights and approvals</h2>
        <p>
          The working commercial draft proposes that rights in the finished film
          and any character developed for it transfer to the client after full
          payment. It also describes written approval checkpoints for the script,
          character designs and look, storyboard, first cut, revision round and
          final delivery. Confirm the final terms in the contract.
        </p>

        <h2>Request a project estimate</h2>
        <p>
          Share the script or initial idea, intended finished duration, target
          screen, required versions and delivery expectations. Hinton can then
          scope the production and confirm the commercial terms in writing.
        </p>
        <p>
          Explore the studio’s <Link href="/services/ai-feature-films">AI feature film</Link>,
          {" "}<Link href="/services/ai-tvc-production">AI TVC</Link> and{" "}
          <Link href="/services/ai-animation">AI animation</Link> capabilities.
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
