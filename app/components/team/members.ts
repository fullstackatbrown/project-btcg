export type Member = {
  name: string;
  role: string;
  classYear?: number;
  photo?: string; //put in at /public/team/<member-image>.jpg
  bio?: string; 
  email?: string;
};

export type TeamSection = {
  title: string;
  members: Member[];
};

export const groupPhoto: string | undefined = undefined;

const placeholderMember: Member = {
  name: "Member Name",
  role: "Role",
  classYear: 2027,
  bio: [
    "________ is a _____ from [hometown] studying [concentration]. Experience, interests and involvement on campus, plus what they enjoy outside of BTCG.",
    "Experience, interests and involvement on campus, plus what they enjoy outside of BTCG.",
    "Experience, interests and involvement on campus, plus what fillerfillerfilerrerfillerfilerrerfillerfilerrerfillerfilerrerfillerfilerr",
  ].join("\n"),
  email: "_______@brown.edu",
};

//placeholder
export const teamSections: TeamSection[] = [
  {
    title: "Executive Board",
    members: Array.from({ length: 9 }, () => placeholderMember),
  },
];
