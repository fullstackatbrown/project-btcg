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
      logo: o.metadata?.logo?.imgix_url,
      url: o.metadata?.url,
    }));
  } catch {
    return [];
  }
}
