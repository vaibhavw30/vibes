import type { Metadata } from "next";
import { InterestSubpage } from "@/components/about/interest-subpage";
import { MoviesGrid } from "@/components/about/movies-grid";
import { getRecentFilms } from "@/lib/letterboxd";

export const metadata: Metadata = {
  title: "Movies",
  description: "Everything I watch, from my Letterboxd.",
};

export default async function MoviesPage() {
  const { films, live } = await getRecentFilms(12);
  return (
    <InterestSubpage
      eyebrow="About · Film"
      title="Everything I watch."
      intro="I log every film on Letterboxd. Don't ask me to defend all the ratings."
    >
      <MoviesGrid films={films} live={live} />
    </InterestSubpage>
  );
}
