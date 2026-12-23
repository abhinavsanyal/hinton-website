import { assertDiscoverabilityDraftPreview } from "@/views/discoverability/shared";
import { notFound } from "next/navigation";
import { AiVideoProductionCostView } from "@/views/discoverability/ai-video-production-cost";

export { metadata } from "@/views/discoverability/ai-video-production-cost";

export default function DraftPage() {
  if (process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview") {
    notFound();
  }
  assertDiscoverabilityDraftPreview();
  return <AiVideoProductionCostView />;
}
