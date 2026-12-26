import { DesignPreviewShell } from "@/views/design-preview-shell";

export const metadata = {
  title: "Hinton Studios — 03-film-festival",
  robots: { index: false, follow: false },
};

export default function DesignPreviewPage() {
  return (
    <DesignPreviewShell
      title="Hinton Studios 03-film-festival design preview"
      src="/design-preview-assets/design-03-film-festival/index.html"
    />
  );
}
