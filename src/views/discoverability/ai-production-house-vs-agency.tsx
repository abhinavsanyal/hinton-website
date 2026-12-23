import { EditorialShell } from "@/components/blog/editorial-shell";
import {
  createDiscoverabilityDraftMetadata,
  DiscoverabilityBreadcrumbJsonLd,
  DiscoverabilityDraftNotice,
  DiscoverabilityFaqJsonLd,
  type FaqItem,
} from "@/views/discoverability/shared";
import Link from "next/link";

const pageTitle = "AI production house or traditional agency: what actually differs";
const pagePath = "/ai-production-house-vs-agency";

const faqs: FaqItem[] = [
  {
    question: "Is an AI production house always cheaper than a traditional agency?",
    answer:
      "No. Cost depends on the creative brief, finished runtime, assets, talent, locations, technical requirements, revision rounds and finishing. Compare itemised scopes rather than assuming one model is always less expensive.",
  },
  {
    question: "Does an AI production house replace live-action production?",
    answer:
      "No. Some stories require real people, physical products, practical locations or live performances. A hybrid production can combine client-supplied live-action footage with AI-generated scenes and conventional finishing.",
  },
  {
    question: "How should a buyer choose a production model?",
    answer:
      "Start with what the film must show, what needs to be physically captured, what can be created, the delivery formats and the approvals required. Choose the production method shot by shot when a hybrid approach is appropriate.",
  },
];

export const metadata = createDiscoverabilityDraftMetadata({
  title: "AI Production House vs Traditional Agency | Hinton Studios",
  description:
    "Compare AI-first, traditional and hybrid film production by workflow, budget drivers, revisions and the situations where each approach makes sense.",
  path: pagePath,
});

export function AiProductionHouseVsAgencyView() {
  return (
    <EditorialShell title={pageTitle} kicker="Choosing a film production partner">
      <DiscoverabilityDraftNotice reason="This comparison is a content draft. Hinton's commercial claims and any references to price or turnaround must receive studio approval before the page can be indexed or published." />
      <p className="editorial-lede">
        An AI production house and a traditional agency are not interchangeable.
        The right model depends on what the film must show, which parts need to be
        captured physically, how much iteration is expected and what the final
        delivery requires.
      </p>
      <DiscoverabilityFaqJsonLd faqs={faqs} />
      <DiscoverabilityBreadcrumbJsonLd title={pageTitle} path={pagePath} />

      <article className="editorial-prose">
        <h2>How the budget is structured</h2>
        <p>
          A traditional live-action production may include crew, locations,
          equipment, talent, wardrobe, art direction, shoot days and post-production.
          An AI-led production may place more of its effort in creative direction,
          script and visual development, generation, iteration, compositing and
          finishing. A fair comparison uses the same deliverables and revision
          assumptions on both sides.
        </p>

        <h2>What shapes the production calendar</h2>
        <p>
          Live-action schedules depend on location and crew availability, casting,
          logistics, shoot planning and post-production. AI-led schedules depend
          on script readiness, references, the generation and review process,
          approvals and finishing. Neither model guarantees a shorter schedule;
          the project scope and decision process determine the plan.
        </p>

        <h2>How revisions and versions differ</h2>
        <p>
          A live-action change after a shoot may require additional filming,
          talent, location and post-production time. An AI-led change may involve
          regenerating selected shots and reworking the edit. In both cases,
          changes outside the approved scope can affect cost and delivery. Language
          versions, aspect ratios and cutdowns should be listed before production
          starts.
        </p>

        <h2>When traditional production is the better fit</h2>
        <p>
          Choose live action when the film must document a real person, a specific
          place, a physical product demonstration or a performance that depends
          on a real actor. It may also be required by a client's procurement,
          legal, insurance or brand process.
        </p>

        <h2>When AI-led production is a useful fit</h2>
        <p>
          AI-led production can be useful when the concept needs imagined worlds,
          stylised environments, visual ideas that are difficult to stage
          physically or multiple creative iterations. It still requires direction,
          selection, continuity review, editing and finishing.
        </p>

        <h2>Why a hybrid approach can make sense</h2>
        <p>
          The choice does not have to be all AI or all live action. Hinton's
          production approach can combine client-supplied live-action footage
          with AI-generated scenes and conventional post-production where the
          brief calls for it. The method should follow the shot list and the
          evidence the film needs to communicate.
        </p>

        <h2>Explore Hinton's production services</h2>
        <p>
          Review the <Link href="/services/ai-tvc-production">AI TVC service</Link>,
          {" "}<Link href="/services/ai-feature-films">AI feature-film production</Link> and{" "}
          <Link href="/services/ai-brand-films">brand-film production</Link> pages.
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
