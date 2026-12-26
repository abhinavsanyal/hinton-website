import { DesignPreviewShell } from "@/views/design-preview-shell";

export const metadata = {
  title: "Hinton Studios — 04-creator-lab",
  robots: { index: false, follow: false },
};

export default function DesignPreviewPage() {
  return (
    <DesignPreviewShell
      title="Hinton Studios 04-creator-lab design preview"
      src="/design-preview-assets/design-04-creator-lab/index.html"
    />
  );
}
