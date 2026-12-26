import { DesignPreviewShell } from "@/views/design-preview-shell";

export const metadata = {
  title: "Hinton Studios — 02-cinematic-director",
  robots: { index: false, follow: false },
};

export default function DesignPreviewPage() {
  return (
    <DesignPreviewShell
      title="Hinton Studios 02-cinematic-director design preview"
      src="/design-preview-assets/design-02-cinematic-director/index.html"
    />
  );
}
