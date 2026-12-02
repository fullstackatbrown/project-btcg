import Image from "next/image";

export type Destination = {
    name: string;
    logo?: string; // path in /public, e.g. "/where-we-go/google.png"
    grow: number; // relative tile width on desktop, copied from the Figma proportions
};

// Placeholders until the real list of companies/schools is decided.
// Two rows of four. The tiles have different widths in the design, so each one has a `grow`.
export const destinationRows: Destination[][] = [
    [
        { name: "Company 1", grow: 140 },
        { name: "Company 2", grow: 108 },
        { name: "Company 3", grow: 128 },
        { name: "Company 4", grow: 160 },
    ],
    [
        { name: "Company 5", grow: 160 },
        { name: "Company 6", grow: 108 },
        { name: "Company 7", grow: 108 },
        { name: "Company 8", grow: 128 },
    ],
];

/**
 * "Where We Go": where members end up after BTCG.
 * Full-width dark brown band with a short red rule next to the title.
 */
export default function WhereWeGo() {
    return (
        <section className="w-full bg-btcg-brown px-6 py-14 lg:px-24 lg:py-16">
            <div className="mx-auto max-w-[1260px]">
                <div className="mx-auto w-4/5">
                    <div className="flex items-center gap-6">
                        <h2 className="shrink-0 text-2xl font-semibold text-white lg:text-4xl">Where We Go</h2>
                        <div aria-hidden className="h-[6px] w-24 bg-btcg-red lg:w-64" />
                    </div>

                    <div className="mt-8 flex flex-col gap-4 lg:gap-6">
                        {destinationRows.map((row, rowIndex) => (
                            // Phones: each row becomes a 2-column grid. Desktop: a flex row where each tile
                            // takes space in proportion to its `grow` value.
                            <ul key={rowIndex} className="grid grid-cols-2 gap-4 lg:flex lg:gap-6">
                                {row.map((place) => (
                                    <li
                                        key={place.name}
                                        style={{ flexGrow: place.grow }}
                                        className="relative flex h-32 items-center justify-center rounded-md bg-btcg-sand lg:h-48 lg:basis-0"
                                    >
                                        {place.logo ? (
                                            <Image
                                                src={place.logo}
                                                alt={place.name}
                                                fill
                                                sizes="(min-width: 1024px) 25vw, 50vw"
                                                className="object-contain p-4"
                                            />
                                        ) : (
                                            <span className="text-sm font-medium text-btcg-mauve">{place.name}</span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}