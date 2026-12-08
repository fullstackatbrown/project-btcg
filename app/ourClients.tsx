import Image from "next/image";
import Link from "next/link";
import { getClients } from "@/lib/cosmic";

export default async function OurClients() {
  const clients = (await getClients()).slice(0, 6);

  return (
    <section className="w-full bg-white px-6 py-10 lg:px-[72px] lg:py-12">
      <div className="mx-auto w-full max-w-[1000px]">
        <div className="flex items-center gap-6 lg:gap-8">
          <h2 className="shrink-0 text-2xl font-semibold text-black lg:text-[32px] lg:leading-tight">
            <Link href="/clients" className="hover:underline">
              Our Clients &gt;
            </Link>
          </h2>

          <div
            aria-hidden
            className="h-[5px] flex-1 bg-btcg-red"
          />
        </div>

        <p className="mt-5 text-base leading-7 text-black lg:mt-6 lg:text-xl lg:leading-8">
          We have partnered with a diverse range of clients, delivering
          impactful solutions across marketing strategy, industry analysis,
          business planning, social media guidance, company scaling, primary
          and secondary research, and more. Explore our past clients below,
          or reach out to learn more about our work!
        </p>

        <div className="mt-5 flex justify-end">
          <Link
            href="/clients"
            className="text-base text-black underline underline-offset-4 hover:text-btcg-red lg:text-lg"
          >
            learn more &gt;
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
          {clients.map((client, i) => (
            <li
              key={`${client.name}-${i}`}
              className="rounded-xl bg-btcg-card p-3 lg:p-5"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-btcg-placeholder">
                {client.logo && (
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 300px, 50vw"
                    className="object-contain p-4 lg:p-6"
                  />
                )}
              </div>

              <p className="mt-3 font-jakarta text-sm font-semibold text-black lg:text-lg">
                {client.name}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}