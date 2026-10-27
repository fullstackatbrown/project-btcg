import Image from "next/image";
import Link from "next/link";

export type Client = {
  name: string;
  logo?: string; // path in /public, e.g. "/clients/acme.png"
  url?: string;
};

// Shared list: reuse this on the full /clients page so both stay in sync.
// Replace these placeholders with your real clients.
export const clients: Client[] = [
  { name: "Client Name" },
  { name: "Client Name" },
  { name: "Client Name" },
  { name: "Client Name" },
  { name: "Client Name" },
  { name: "Client Name" },
  { name: "Client Name" },
  { name: "Client Name" },
];

export default function OurClients() {
  return (
    <section className="w-full bg-white px-6 py-14 lg:px-24 lg:py-20">
      <div className="mx-auto max-w-[1260px]">
        {/* Title with the thick red rule running to the right edge */}
        <div className="flex items-center gap-6">
          <h2 className="shrink-0 text-2xl font-semibold text-black lg:text-4xl">
            <Link href="/clients" className="hover:underline">
              Our Clients &gt;
            </Link>
          </h2>
          <div aria-hidden className="h-[6px] flex-1 bg-btcg-red" />
        </div>

        <p className="mt-6 max-w-[1200px] font-jakarta text-base leading-7 text-black lg:text-xl lg:leading-8">
          We have partnered with a diverse range of clients, delivering impactful solutions across
          marketing strategy, industry analysis, business planning, social media guidance, company
          scaling, primary and secondary research, and more. Explore our past clients below, or
          reach out to learn more about our work!
        </p>

        {/* In the design, this link sits right under the paragraph, above the grid */}
        <div className="mt-2 flex justify-end">
          <Link
            href="/clients"
            className="text-sm text-black underline underline-offset-4 hover:text-btcg-red"
          >
            learn more &gt;
          </Link>
        </div>

        {/* 2 columns on phones, 4 on desktop: 8 clients fill two neat rows */}
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-9">
          {clients.map((client, i) => (
            <li key={`${client.name}-${i}`} className="rounded-lg bg-btcg-card p-3 lg:p-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-md bg-btcg-placeholder">
                {client.logo && (
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-contain p-4"
                  />
                )}
              </div>
              <p className="mt-3 text-sm font-medium text-black lg:text-base">{client.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}