import Image from "next/image";
import Link from "next/link";

/**
 * Homepage "Meet Our Team" band: a wide team photo with a dark brown text block under it.
 * Figma: Homepage frame, section right after the mission statement.
 */
export default function MeetOurTeam() {
    return (
        <section className="w-full">
            {/* `fill` images need a parent with a set height and `relative` */}
            <div className="relative h-[240px] w-full md:h-[360px] lg:h-[480px]">
                {/* TODO: the Figma uses a closer crop of 6 members. Export it from Figma into
            public/images/ and point `src` at it. */}
                <Image
                    src="/images/team.jpg"
                    alt="BTCG team members posing together"
                    fill
                    sizes="100vw"
                    quality={90}
                    className="object-cover object-top"
                />
            </div>

            <div className="bg-btcg-brown px-6 py-10 lg:px-24 lg:py-14">
                <div className="mx-auto max-w-[1060px]">
                    <div className="mx-auto w-4/5">
                        {/* Title with a red rule running to the right, same pattern as Our Clients */}
                        <div className="flex items-center gap-6">
                            <h2 className="shrink-0 text-3xl font-semibold text-white lg:text-4xl">
                                <Link href="/team" className="hover:underline">
                                    Meet Our Team &gt;
                                </Link>
                            </h2>
                            <div aria-hidden className="h-[6px] flex-1 bg-btcg-red" />
                        </div>

                        <p className="mt-7 text-base leading-6 text-white lg:text-2xl lg:leading-8">
                            BTCG fosters a collaborative community of like-minded yet diverse peers who share a
                            passion for using technology to drive meaningful impact.
                        </p>

                        <div className="mt-1 flex justify-end">
                            <Link
                                href="/team"
                                className="text-lg leading-[60px] text-white underline underline-offset-4 hover:text-btcg-sand lg:text-2xl"
                            >
                                learn more &gt;
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}