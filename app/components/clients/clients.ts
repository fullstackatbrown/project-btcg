export type { Client } from "@/lib/cosmic";

export type Stat = {
  value: string;
  label: string;
};

// replace placeholders with numbers
export const stats: Stat[] = [
  { value: "30", label: "Clients" },
  { value: "50%", label: "Information Type" },
  { value: "30", label: "Projects" },
];

