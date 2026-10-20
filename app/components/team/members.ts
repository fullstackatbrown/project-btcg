export type Member = {
  name: string;
  role: string;
  photo?: string; // put in at /public/team/<member-image>.jpg
};

export type TeamSection = {
  title: string;
  members: Member[];
};

export const groupPhoto: string | undefined = undefined;

// replace placeholders with roster
export const teamSections: TeamSection[] = [
  {
    title: "Executive Board",
    members: [
      { name: "Member Name", role: "Role" },
      { name: "Member Name", role: "Role" },
      { name: "Member Name", role: "Role" },
      { name: "Member Name", role: "Role" },
      { name: "Member Name", role: "Role" },
      { name: "Member Name", role: "Role" },
      { name: "Member Name", role: "Role" },
      { name: "Member Name", role: "Role" },
      { name: "Member Name", role: "Role" },
    ],
  },
];
