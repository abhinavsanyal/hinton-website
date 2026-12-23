import { assertDiscoverabilityDraftPreview } from "@/views/discoverability/shared";
import { AiVideoProductionCostView } from "@/views/discoverability/ai-video-production-cost";

export { metadata } from "@/views/discoverability/ai-video-production-cost";

export default function DraftPage() {
  assertDiscoverabilityDraftPreview();
  return <AiVideoProductionCostView />;
}
