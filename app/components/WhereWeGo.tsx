import Image from "next/image";
import { getDestinations } from "@/lib/cosmic";

export default async function WhereWeGo() {
    const destinations = await getDestinations();

    return (
        <section className="w-full bg-btcg-brown px-6 py-14 lg:px-24 lg:py-16">
            <div className="mx-auto max-w-[1260px]">
                <div className="flex items-center gap-6">
                    <h2 className="shrink-0 text-2xl font-semibold text-white lg:text-4xl">
                        Where We Go
                    </h2>
                    <div aria-hidden className="h-[6px] w-24 bg-btcg-red lg:w-64" />
                </div>

                <ul className="mt-8 flex flex-wrap justify-center gap-4 lg:gap-6">
                    {destinations.map((place) => (
                        <li
                            key={place.name}
                            className="relative h-28 w-[calc(50%-0.5rem)] rounded-md bg-btcg-sand sm:w-40 lg:h-36 lg:w-52"
                        >
                            {place.logo ? (
                                <Image
                                    src={place.logo}
                                    alt={place.name}
                                    fill
                                    sizes="(min-width: 1024px) 208px, 50vw"
                                    className="object-contain p-4"
                                />
                            ) : (
                                <span className="flex h-full items-center justify-center px-2 text-center text-sm font-medium text-btcg-mauve">
                                    {place.name}
                                </span>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}