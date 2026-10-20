import Link from "next/link";
import Image from "next/image";

export type Client = {
  name: string;
  logo?: string; // path in /public, e.g. "/clients/acme.png"
  url?: string;
};

// Shared list: reuse this on the full /ourclients page so both stay in sync.
// Replace these placeholders with your real clients.
export const clients: Client[] = [
  { name: "Client One" },
  { name: "Client Two" },
  { name: "Client Three" },
  { name: "Client Four" },
  { name: "Client Five" },
  { name: "Client Six" },
  { name: "Client Seven" },
  { name: "Client Eight" },
];

export default function OurClients() {
  return (
    <section className="w-full py-8">
      <Link
        href="/ourclients"
        className="group mb-4 inline-flex items-center gap-2 text-2xl font-semibold text-black hover:underline dark:text-zinc-50"
      >
        Our Clients
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </Link>

      <ul className="flex flex-nowrap gap-4 overflow-hidden">
        {clients.map((client) => (
          <li
            key={client.name}
            className="flex h-20 w-40 shrink-0 items-center justify-center rounded-lg border border-black/[.08] bg-white px-4 text-center text-sm font-medium text-zinc-700 dark:border-white/[.145] dark:bg-zinc-900 dark:text-zinc-300"
          >
            {client.logo ? (
              <Image
                src={client.logo}
                alt={client.name}
                width={120}
                height={60}
                className="max-h-14 w-auto object-contain"
              />
            ) : (
              client.name
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
