import { assertDiscoverabilityDraftPreview } from "@/views/discoverability/shared";
import { MicrodramaCostPerEpisodeView } from "@/views/discoverability/microdrama-cost-per-episode";

export { metadata } from "@/views/discoverability/microdrama-cost-per-episode";

export default function DraftPage() {
  assertDiscoverabilityDraftPreview();
  return <MicrodramaCostPerEpisodeView />;
}
