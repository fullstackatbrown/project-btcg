import type { Metadata } from "next";
import ClientCard from "../components/clients/ClientCard";
import { getClientStats } from "../components/clients/clients";
import ClientsHero from "../components/clients/ClientsHero";
import { getClients } from "@/lib/cosmic";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Our Clients | Brown Technology Consulting Group",
  description:
    "The organizations Brown Technology Consulting Group (BTCG) has partnered with.",
};

export default async function ClientsPage() {
  const clients = await getClients();

  return (
    <main className="flex-1 bg-btcg-page pb-16 text-black lg:pb-20">
      <ClientsHero stats={getClientStats(clients)} />

      <div className="mx-auto max-w-[1260px] px-6">
        <ul
          role="list"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8"
        >
          {clients.map((client, i) => (
            <li key={`${client.name}-${i}`}>
              <ClientCard client={client} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}