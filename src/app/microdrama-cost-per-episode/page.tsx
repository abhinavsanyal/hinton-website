import { assertDiscoverabilityDraftPreview } from "@/views/discoverability/shared";
import { notFound } from "next/navigation";
import { MicrodramaCostPerEpisodeView } from "@/views/discoverability/microdrama-cost-per-episode";

export { metadata } from "@/views/discoverability/microdrama-cost-per-episode";

export default function DraftPage() {
  if (process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview") {
    notFound();
  }
  assertDiscoverabilityDraftPreview();
  return <MicrodramaCostPerEpisodeView />;
}
