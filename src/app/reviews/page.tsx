import { assertDiscoverabilityDraftPreview } from "@/views/discoverability/shared";
import { notFound } from "next/navigation";
import { ReviewsView } from "@/views/discoverability/reviews";

export { metadata } from "@/views/discoverability/reviews";

export default function DraftPage() {
  if (process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview") {
    notFound();
  }
  assertDiscoverabilityDraftPreview();
  return <ReviewsView />;
}
