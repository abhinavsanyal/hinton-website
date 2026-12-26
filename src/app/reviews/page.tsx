import { assertDiscoverabilityDraftPreview } from "@/views/discoverability/shared";
import { ReviewsView } from "@/views/discoverability/reviews";

export { metadata } from "@/views/discoverability/reviews";

export default function DraftPage() {
  assertDiscoverabilityDraftPreview();
  return <ReviewsView />;
}
