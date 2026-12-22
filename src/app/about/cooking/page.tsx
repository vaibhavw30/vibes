import type { Metadata } from "next";
import { ComingLive, InterestSubpage } from "@/components/about/interest-subpage";

export const metadata: Metadata = {
  title: "Cooking",
  description: "I cook with whole ingredients. It turned into a garden and beehives.",
};

export default function CookingPage() {
  return (
    <InterestSubpage
      eyebrow="About · Kitchen"
      title="Cooking from whole ingredients."
      intro="This is where it started. Cooking led to a garden, then beehives, then a farmers' market stall. Here's the food part."
    >
      <ComingLive note="I'll post photos of stuff I've actually made here. No styling. It fills up as I cook." />
    </InterestSubpage>
  );
}
