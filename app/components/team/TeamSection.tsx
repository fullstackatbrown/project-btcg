import type { TeamSection as TeamSectionData } from "./members";
import MemberCard from "./MemberCard";

type TeamSectionProps = {
  section: TeamSectionData;
};

export default function TeamSection({ section }: TeamSectionProps) {
  const headingId = `${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-heading`;

  return (
    <section aria-labelledby={headingId} className="mt-8 lg:mt-12">
      <h2
        id={headingId}
        className="px-1 text-3xl font-bold text-black sm:text-4xl lg:px-14 lg:text-5xl xl:text-[54px]"
      >
        {section.title}
      </h2>
      <ul
        role="list"
        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-x-9 lg:gap-y-[60px]"
      >
        {section.members.map((member, i) => (
          <li key={`${member.name}-${i}`}>
            <MemberCard member={member} />
          </li>
        ))}
      </ul>
    </section>
  );
}
