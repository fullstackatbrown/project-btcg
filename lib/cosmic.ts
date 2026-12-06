import { createBucketClient } from '@cosmicjs/sdk';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG || '',
  readKey: process.env.COSMIC_READ_KEY || '',
  writeKey: process.env.COSMIC_WRITE_KEY || '',
});

export type Client = {
  name: string;
  year?: number;
  description?: string;
  image?: string; // project photo on the /clients page
  logo?: string; // logo on the home page
  url?: string;
};

export async function getClients(): Promise<Client[]> {
  try {
    const { objects } = await cosmic.objects
      .find({ type: "clients" })
      .props("title,metadata")
      .depth(1);

    return objects.map((o: any) => ({
      name: o.title,
      year: o.metadata?.year ? Number(o.metadata.year) : undefined,
      description: o.metadata?.description,
      image: o.metadata?.image?.imgix_url,
      logo: o.metadata?.client_logo?.imgix_url,
      url: o.metadata?.url,
    }));
  } catch {
    return [];
  }
}

export type Member = {
  name: string;
  role: string;
  classYear?: number;
  photo?: string;
  bio?: string;
  email?: string;
};

export type TeamSection = {
  title: string;
  members: Member[];
};

// Sections show in this order; any new section added in Cosmic goes after these
const SECTION_ORDER = ["Executive Board"];

export async function getTeamSections(): Promise<TeamSection[]> {
  try {
    const { objects } = await cosmic.objects
      .find({ type: "team-members" })
      .props("title,metadata")
      .sort("order") // matches the drag-and-drop order in the Cosmic dashboard
      .depth(1);

    const sections = new Map<string, Member[]>(SECTION_ORDER.map((title) => [title, []]));
    for (const o of objects as any[]) {
      // A dropdown field returns its value as "section.value"
      const title = o.metadata?.section?.value ?? o.metadata?.section ?? "Members";
      if (!sections.has(title)) sections.set(title, []);
      sections.get(title)!.push({
        name: o.title,
        role: o.metadata?.role ?? "",
        classYear: o.metadata?.class_year ? Number(o.metadata.class_year) : undefined,
        photo: o.metadata?.photo?.imgix_url,
        bio: o.metadata?.bio,
        email: o.metadata?.email,
      });
    }
    return [...sections].map(([title, members]) => ({ title, members }));
  } catch {
    return [];
  }



}

export type Destination = {
  name: string;
  logo?: string;
};

export async function getDestinations(): Promise<Destination[]> {
  try {
    const { objects } = await cosmic.objects
      .find({ type: "companies" })
      .props("title,metadata")
      .sort("order")
      .depth(1);

    return objects.map((o: any) => ({
      name: o.metadata?.company_name || o.title,
      logo: o.metadata?.logo?.imgix_url, // change "logo" if the Logo field's key is different
    }));
  } catch {
    return [];
  }
}
