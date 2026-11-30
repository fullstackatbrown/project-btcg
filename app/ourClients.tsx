import Image from "next/image";
import Link from "next/link";
import { getClients } from "@/lib/cosmic";

export default async function OurClients() {
  //following figma spec
  const clients = (await getClients()).slice(0, 8);
  return (
    <section className="w-full bg-white px-6 py-14 lg:pt-[172px] lg:pb-[136px]">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex items-center gap-6 lg:gap-14 lg:pl-[17px]">
          <h2 className="shrink-0 text-2xl font-semibold text-black lg:text-[48px] lg:leading-tight">
            <Link href="/clients" className="hover:underline">
              Our Clients &gt;
            </Link>
          </h2>
          <div aria-hidden className="h-1.5 flex-1 bg-[#621c14] lg:mr-[58px] lg:h-3" />
        </div>

        <p className="mt-6 text-lg leading-7 text-black lg:mt-[62px] lg:text-[32px] lg:leading-10">
          We have partnered with a diverse range of clients, delivering impactful solutions across
          marketing strategy, industry analysis, business planning, social media guidance, company
          scaling, primary and secondary research, and more. Explore our past clients below, or
          reach out to learn more about our work!
        </p>

        <div className="mt-2 flex justify-end lg:mt-1 lg:-mr-1.5">
          <Link
            href="/clients"
            className="text-lg text-black underline underline-offset-4 hover:text-btcg-red lg:text-2xl lg:leading-8"
          >
            learn more &gt;
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-4 lg:mt-[54px] lg:grid-cols-4 lg:gap-x-[72px] lg:gap-y-[50px]">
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
                    sizes="(min-width: 1024px) 204px, 50vw"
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
    </section>
  );
}
