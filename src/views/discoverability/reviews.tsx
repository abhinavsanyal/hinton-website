import { EditorialShell } from "@/components/blog/editorial-shell";
import { ClientTestimonial } from "@/views/home/client-testimonial";
import {
  createDiscoverabilityDraftMetadata,
  DiscoverabilityBreadcrumbJsonLd,
  DiscoverabilityDraftNotice,
} from "@/views/discoverability/shared";
import { testimonial } from "@/data/testimonial";

const pageTitle = "Hinton Studios reviews and client testimonials";
const pagePath = "/reviews";

export const metadata = createDiscoverabilityDraftMetadata({
  title: "Hinton Studios Reviews & Client Testimonials",
  description:
    "Watch a published client testimonial from TrendLoud and learn about the experience of working with Hinton Studios.",
  path: pagePath,
});

export function ReviewsView() {
  return (
    <EditorialShell title={pageTitle} kicker="Client experience">
      <DiscoverabilityDraftNotice reason="This page currently contains one already-published client video testimonial. Add further named quotes only after the client has approved the wording and its publication." />
      <p className="editorial-lede">
        Client feedback should be specific, attributable and shared with
        permission. Hinton currently has a published video conversation with
        TrendLoud; this page does not claim an aggregate rating or a total review
        count.
      </p>
      <DiscoverabilityBreadcrumbJsonLd title={pageTitle} path={pagePath} />
      <ClientTestimonial />
      <p className="editorial-prose">
        <a href={testimonial.path}>Open the TrendLoud testimonial player ↗</a>
      </p>
    </EditorialShell>
  );
}
