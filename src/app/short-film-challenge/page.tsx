import { ShortFilmChallengeView, shortFilmChallengeMetadata } from "@/views/short-film-challenge";

export const metadata = shortFilmChallengeMetadata;
export const revalidate = 900;

export default function ShortFilmChallengePage() {
  return <ShortFilmChallengeView />;
}
