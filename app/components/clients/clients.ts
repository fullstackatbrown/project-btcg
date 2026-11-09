export type Client = {
  name: string;
  year: number;
  description: string;
  image?: string; // put in at /public/clients/<client-image>.jpg
};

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

const placeholderDescription =
  "Project Description Project DescriptionProject DescriptionProject Description";

// replace placeholders with clients
export const clients: Client[] = [
  { name: "Client Name", year: 2026, description: placeholderDescription },
  { name: "Client Name", year: 2026, description: placeholderDescription },
  { name: "Client Name", year: 2026, description: placeholderDescription },
  { name: "Client Name", year: 2026, description: placeholderDescription },
  { name: "Client Name", year: 2026, description: placeholderDescription },
  { name: "Client Name", year: 2026, description: placeholderDescription },
];
