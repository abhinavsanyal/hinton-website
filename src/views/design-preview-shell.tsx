"use client";

import { useEffect, useRef, useState } from "react";
import { SiteHeader } from "@/views/home/site-header";
import { SeoFooter } from "@/views/home/seo-footer";
import { homeContent } from "@/data/mocks/home";

interface DesignPreviewShellProps {
  title: string;
  src: string;
}

export function DesignPreviewShell({ title, src }: DesignPreviewShellProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [frameHeight, setFrameHeight] = useState(1200);

  useEffect(() => {
    const resizeFrame = (event: MessageEvent) => {
      if (event.source !== frameRef.current?.contentWindow) return;
      if (event.data?.type !== "hinton-design-preview:resize") return;
      const nextHeight = Number(event.data.height);
      if (Number.isFinite(nextHeight) && nextHeight > 0) {
        setFrameHeight(Math.ceil(nextHeight));
      }
    };

    window.addEventListener("message", resizeFrame);
    return () => window.removeEventListener("message", resizeFrame);
  }, []);

  return (
    <>
      <SiteHeader nav={homeContent.nav} logo={homeContent.logo} />
      <main className="w-full">
        <div aria-hidden="true" className="h-28" />
        <iframe
          ref={frameRef}
          title={title}
          src={src}
          onLoad={() => frameRef.current?.contentWindow?.postMessage({ type: "hinton-design-preview:measure" }, window.location.origin)}
          style={{ display: "block", width: "100%", height: frameHeight, border: 0 }}
          allow="fullscreen"
          scrolling="no"
        />
      </main>
      <SeoFooter />
    </>
  );
}
