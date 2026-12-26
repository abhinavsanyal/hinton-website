import { assertDiscoverabilityDraftPreview } from "@/views/discoverability/shared";
import { AiProductionHouseVsAgencyView } from "@/views/discoverability/ai-production-house-vs-agency";

export { metadata } from "@/views/discoverability/ai-production-house-vs-agency";

export default function DraftPage() {
  assertDiscoverabilityDraftPreview();
  return <AiProductionHouseVsAgencyView />;
}
