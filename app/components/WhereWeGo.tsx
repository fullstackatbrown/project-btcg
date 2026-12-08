import Image from "next/image";
import { getDestinations } from "@/lib/cosmic";

export default async function WhereWeGo() {
  const destinations = (await getDestinations()).filter((d) => d.logo);

  return (
    <section className="w-full bg-btcg-brown px-6 py-10 lg:px-[72px] lg:py-12">
      <div className="mx-auto w-full max-w-[1000px]">
        <div className="flex items-center gap-6 lg:gap-8">
          <h2 className="shrink-0 text-2xl font-semibold text-white lg:text-[32px] lg:leading-tight">
            Where We Go
          </h2>

          <div
            aria-hidden
            className="h-[5px] flex-1 bg-btcg-red"
          />
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-4 lg:mt-8 lg:grid-cols-4 lg:gap-5">
          {destinations.map((place) => (
            <li
              key={place.name}
              className="relative flex h-24 items-center justify-center rounded-lg bg-btcg-sand lg:h-[140px]"
            >
              <Image
                src={place.logo!}
                alt={place.name}
                fill
                unoptimized
                sizes="(min-width: 1024px) 235px, 50vw"
                className="object-contain p-4 lg:p-5"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}