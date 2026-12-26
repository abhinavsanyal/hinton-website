export const metadata = {
  title: "Hinton Studios — 04-creator-lab",
  robots: { index: false, follow: false },
};

export default function DesignPreviewPage() {
  return (
    <main style={{ width: "100%", minHeight: "100dvh", margin: 0, padding: 0 }}>
      <iframe
        title="Hinton Studios 04-creator-lab design preview"
        src="/design-preview-assets/design-04-creator-lab/index.html"
        style={{ display: "block", width: "100%", height: "100dvh", border: 0 }}
        allow="fullscreen"
      />
    </main>
  );
}
