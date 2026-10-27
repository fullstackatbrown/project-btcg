import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import GroupPhoto from "../components/team/GroupPhoto";
import { groupPhoto, teamSections } from "../components/team/members";
import TeamHero from "../components/team/TeamHero";
import TeamSection from "../components/team/TeamSection";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Our Team | Brown Technology Consulting Group",
  description:
    "Meet the students behind Brown Technology Consulting Group (BTCG).",
};

export default function TeamPage() {
  return (
    <main
      className={`${plusJakartaSans.className} flex-1 bg-white pb-20 text-black`}
    >
      <TeamHero />
      <div className="mx-auto max-w-[1260px] px-6">
        <div className="mt-12 lg:mt-20">
          <GroupPhoto src={groupPhoto} />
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
