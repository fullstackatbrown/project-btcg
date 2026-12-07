import type { Client } from "@/lib/cosmic";

export type { Client } from "@/lib/cosmic";

export type Stat = {
  value: string;
  label: string;
};

// Spring comes before Fall within a year
const termRank = (c: Client) => (c.year ?? 0) * 2 + (c.semester === "Fall" ? 1 : 0);

// Worked out from the clients in Cosmic, so the numbers stay right as clients are added
export function getClientStats(clients: Client[]): Stat[] {
  const latest = Math.max(0, ...clients.map(termRank));
  const current = clients.filter((c) => c.year && termRank(c) === latest).length;
  const semesters = new Set(clients.filter((c) => c.year).map(termRank)).size;

  return [
    { value: String(clients.length), label: "Clients" },
    { value: String(current), label: "Current Clients" },
    { value: String(semesters), label: "Semesters" },
  ];
}
