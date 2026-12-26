import { shortFilmChallengeContent, getShortFilmChallengePhase } from "@/data/mocks/short-film-challenge";
import { homeContent } from "@/data/mocks/home";
import { SiteHeader } from "@/views/home/site-header";
import { SeoFooter } from "@/views/home/seo-footer";
import { ShortFilmChallengeHero } from "@/views/short-film-challenge/hero";
import { ChallengeStory } from "@/views/short-film-challenge/story";
import { ChallengePrizes } from "@/views/short-film-challenge/prizes";
import { ChallengeJudging } from "@/views/short-film-challenge/judging";
import { ChallengeTimeline } from "@/views/short-film-challenge/timeline";
import { ChallengeRequirements, ChallengeFAQ } from "@/views/short-film-challenge/rules-and-faq";
import { ChallengeClosing } from "@/views/short-film-challenge/closing";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";
import { siteConfig } from "@/lib/site";

export const shortFilmChallengeMetadata = generateMetadata({
  title: "Hinton Short Film Challenge — Season 1",
  description:
    "Discover. Create. Compete. Get discovered. Explore the Hinton Studios Short Film Challenge, its ₹1,00,000 prize pool, judging approach and creator opportunities.",
  url: "/short-film-challenge",
});

const pageUrl = siteConfig.url + "/short-film-challenge";

export function ShortFilmChallengeView() {
  const phase = getShortFilmChallengePhase();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        name: shortFilmChallengeContent.name,
        description: shortFilmChallengeContent.introduction,
        url: pageUrl,
        isPartOf: { "@id": siteConfig.url + "/#website" },
        about: { "@id": siteConfig.url + "/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: shortFilmChallengeContent.name, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: shortFilmChallengeContent.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <SiteHeader nav={homeContent.nav} logo={homeContent.logo} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-btn focus:bg-white focus:px-4 focus:py-3 focus:text-black">
        Skip to content
      </a>
      <main id="main" className="overflow-hidden bg-black text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <ShortFilmChallengeHero phase={phase} />
        <ChallengeStory />
        <ChallengePrizes />
        <ChallengeJudging />
        <ChallengeTimeline phase={phase} />
        <ChallengeRequirements />
        <ChallengeFAQ />
        <ChallengeClosing />
      </main>
      <SeoFooter />
    </>
  );
}
