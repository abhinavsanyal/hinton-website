import { DesignPreviewShell } from "@/views/design-preview-shell";

export const metadata = {
  title: "Hinton Studios — 01-editorial-comic",
  robots: { index: false, follow: false },
};

export default function DesignPreviewPage() {
  return (
    <DesignPreviewShell
      title="Hinton Studios 01-editorial-comic design preview"
      src="/design-preview-assets/design-01-editorial-comic/index.html"
    />
  );
}
