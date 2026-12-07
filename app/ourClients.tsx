import Image from "next/image";
import Link from "next/link";
import { getClients } from "@/lib/cosmic";

export default async function OurClients() {
  const clients = (await getClients()).slice(0, 6);

  return (
    <section className="w-full bg-white px-6 py-14 lg:px-24 lg:py-20">
      <div className="mx-auto max-w-[1260px]">
        <div className="mx-auto w-4/5">
          <div className="flex items-center gap-6 lg:gap-14">
            <h2 className="shrink-0 text-2xl font-semibold text-black lg:text-[48px] lg:leading-tight">
              <Link href="/clients" className="hover:underline">
                Our Clients &gt;
              </Link>
            </h2>
            <div aria-hidden className="h-1.5 flex-1 bg-[#621c14] lg:h-3" />
          </div>

          <p className="mt-6 text-lg leading-7 text-black lg:mt-[62px] lg:text-[32px] lg:leading-10">
            We have partnered with a diverse range of clients, delivering impactful solutions across
            marketing strategy, industry analysis, business planning, social media guidance, company
            scaling, primary and secondary research, and more. Explore our past clients below, or
            reach out to learn more about our work!
          </p>

          <div className="mt-2 flex justify-end lg:mt-1">
            <Link
              href="/clients"
              className="text-lg text-black underline underline-offset-4 hover:text-btcg-red lg:text-2xl lg:leading-8"
            >
              learn more &gt;
            </Link>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-4 lg:mt-[54px] lg:grid-cols-3 lg:gap-9">
            {clients.map((client, i) => (
              <li
                key={`${client.name}-${i}`}
                className="rounded-lg bg-btcg-card p-3 lg:rounded-[14px] lg:p-[26px] lg:pb-[39px]"
              >
                <div className="relative aspect-[204/202] w-full overflow-hidden rounded-md bg-btcg-placeholder lg:rounded-lg">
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
                <p className="mt-3 font-jakarta text-sm font-semibold text-black lg:mt-[11px] lg:text-2xl lg:leading-[30px]">
                  {client.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
