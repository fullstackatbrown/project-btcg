import { createBucketClient } from '@cosmicjs/sdk';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG || '',
  readKey: process.env.COSMIC_READ_KEY || '',
  writeKey: process.env.COSMIC_WRITE_KEY || '',
});

export type Client = {
  name: string;
  year?: number;
  semester?: string;
  description?: string;
  image?: string; // project photo on the /clients page
  logo?: string; // logo on the home page
  url?: string;
};

// The shape of the Cosmic objects we read (only the fields we use)
type CosmicImage = { imgix_url?: string };

type CosmicClient = {
  title: string;
  metadata?: {
    year?: number | string;
    semester?: string;
    description?: string;
    image?: CosmicImage;
    client_logo?: CosmicImage;
    url?: string;
  };
};

type CosmicMember = {
  title: string;
  metadata?: {
    full_name?: string;
    section?: string | { value?: string };
    role?: string;
    class_year?: number | string;
    photo?: CosmicImage;
    bio?: string;
    email?: string;
  };
};

export async function getClients(): Promise<Client[]> {
  try {
    const { objects } = await cosmic.objects
      .find({ type: "clients" })
      .props("title,metadata")
      .sort("order")
      .depth(1);

    return (objects as CosmicClient[]).map((o) => ({
      name: o.title,
      year: o.metadata?.year ? Number(o.metadata.year) : undefined,
      semester: o.metadata?.semester || undefined,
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
const SECTION_ORDER = ["Executive Board", "Project Leaders", "Consultants"];

export async function getTeamSections(): Promise<TeamSection[]> {
  try {
    const { objects } = await cosmic.objects
      .find({ type: "team-members" })
      .props("title,metadata")
      .sort("order") // matches the drag-and-drop order in the Cosmic dashboard
      .depth(1);

    const sections = new Map<string, Member[]>(SECTION_ORDER.map((title) => [title, []]));
    for (const o of objects as CosmicMember[]) {
      // A dropdown field returns its value as "section.value"
      const section = o.metadata?.section;
      const title = (typeof section === "string" ? section : section?.value) ?? "Members";
      if (!sections.has(title)) sections.set(title, []);
      sections.get(title)!.push({
        name: o.metadata?.full_name || o.title,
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
      logo: o.metadata?.logo?.imgix_url,
    }));
  } catch (e) {
    console.error("getDestinations failed:", e);
    return [];
  }
}

export type WebsiteImages = {
  homepageHero?: string;
  homepageTeam?: string;
  teamPage?: string;
};

type CosmicWebsiteImages = {
  metadata?: {
    homepage_hero?: CosmicImage;
    homepage_team?: CosmicImage;
    team_page?: CosmicImage;
  };
};

export async function getWebsiteImages(): Promise<WebsiteImages> {
  try {
    const { objects } = await cosmic.objects
      .find({ type: "website-images" })
      .props("metadata")
      .depth(1);

    const images = (objects as CosmicWebsiteImages[])[0]?.metadata;

    return {
      homepageHero: images?.homepage_hero?.imgix_url,
      homepageTeam: images?.homepage_team?.imgix_url,
      teamPage: images?.team_page?.imgix_url,
    };
  } catch (error) {
    console.error("Failed to fetch website images:", error);
    return {};
  }
}