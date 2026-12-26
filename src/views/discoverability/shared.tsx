import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { generateMetadata } from "@/utils/seo/generate-page-metadata";
import { siteConfig } from "@/lib/site";

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Draft commercial pages are available on Vercel Preview deployments for
 * stakeholder review. They intentionally return 404 in production until
 * the relevant commercial and client approvals are complete.
 */
export function assertDiscoverabilityDraftPreview() {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.VERCEL_ENV !== "preview"
  ) {
    notFound();
  }
}

export function createDiscoverabilityDraftMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const base = generateMetadata({ title, description, url: path });

  return {
    ...base,
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
      },
    },
  };
}

export function DiscoverabilityFaqJsonLd({
  faqs,
}: {
  faqs: FaqItem[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function DiscoverabilityDraftNotice({
  reason,
}: {
  reason: string;
}) {
  return (
    <aside className="editorial-card" aria-label="Publication status">
      <p className="editorial-kicker">Draft for review · not approved for publication</p>
      <p>{reason}</p>
    </aside>
  );
}

export function DiscoverabilityBreadcrumbJsonLd({
  title,
  path,
}: {
  title: string;
  path: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: title, item: `${siteConfig.url}${path}` },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
