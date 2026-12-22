import type { Metadata } from "next";
import { InterestSubpage } from "@/components/about/interest-subpage";
import { StayingActivePanel } from "@/components/about/staying-active-panel";
import { getActivityWeek } from "@/lib/activity";

export const metadata: Metadata = {
  title: "Staying active",
  description: "My training this week, from Fitbit.",
};

export default async function TrainingPage() {
  const week = await getActivityWeek();
  return (
    <InterestSubpage
      eyebrow="About · Staying active"
      title="Trying to make it stick."
      intro="I'm fine at the gym once I'm there. Getting there is the problem. I log it to stay honest, and this week comes straight from Fitbit."
    >
      <StayingActivePanel {...week} />
    </InterestSubpage>
  );
}
