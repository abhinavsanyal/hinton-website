import { assertDiscoverabilityDraftPreview } from "@/views/discoverability/shared";
import { notFound } from "next/navigation";
import { AiProductionHouseVsAgencyView } from "@/views/discoverability/ai-production-house-vs-agency";

export { metadata } from "@/views/discoverability/ai-production-house-vs-agency";

export default function DraftPage() {
  if (process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview") {
    notFound();
  }
  assertDiscoverabilityDraftPreview();
  return <AiProductionHouseVsAgencyView />;
}
