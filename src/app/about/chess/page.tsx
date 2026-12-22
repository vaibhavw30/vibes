import type { Metadata } from "next";
import { InterestSubpage } from "@/components/about/interest-subpage";
import { ChessLive } from "@/components/about/chess-live";
import { getChessProfile } from "@/lib/chess";

export const metadata: Metadata = {
  title: "Chess",
  description: "My rating and recent games from Chess.com.",
};

export default async function ChessPage() {
  const profile = await getChessProfile(5);
  return (
    <InterestSubpage
      eyebrow="About · Chess"
      title="Stuck around 1300."
      intro="I've been here a while and I'm not letting it go. Ratings and recent games are below, losses included."
    >
      <ChessLive {...profile} />
    </InterestSubpage>
  );
}
