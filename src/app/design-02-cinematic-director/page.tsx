export const metadata = {
  title: "Hinton Studios — 02-cinematic-director",
  robots: { index: false, follow: false },
};

export default function DesignPreviewPage() {
  return (
    <main style={{ width: "100%", minHeight: "100dvh", margin: 0, padding: 0 }}>
      <iframe
        title="Hinton Studios 02-cinematic-director design preview"
        src="/design-preview-assets/design-02-cinematic-director/index.html"
        style={{ display: "block", width: "100%", height: "100dvh", border: 0 }}
        allow="fullscreen"
      />
    </main>
  );
}
