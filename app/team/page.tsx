import type { Metadata } from "next";
import GroupPhoto from "../components/team/GroupPhoto";
import { groupPhoto } from "../components/team/members";
import { getTeamSections, getWebsiteImages } from "@/lib/cosmic";
import TeamHero from "../components/team/TeamHero";
import TeamSection from "../components/team/TeamSection";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Our Team | Brown Technology Consulting Group",
  description:
    "Meet the students behind Brown Technology Consulting Group (BTCG).",
};

export default async function TeamPage() {
  const [teamSections, images] = await Promise.all([
    getTeamSections(),
    getWebsiteImages(),
  ]);

  return (
    <main className="flex-1 bg-btcg-page pb-20 text-black">
      <TeamHero />

      <div className="mx-auto max-w-[1260px] px-6">
        <div className="mt-12 lg:mt-20">
          <GroupPhoto src={images.teamPage || groupPhoto} />
        </div>

        {teamSections
          .filter((section) => section.members.length > 0)
          .map((section) => (
            <TeamSection key={section.title} section={section} />
          ))}
      </div>
    </main>
  );
}