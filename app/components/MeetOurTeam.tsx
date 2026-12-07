import Image from "next/image";
import Link from "next/link";
import { getWebsiteImages } from "@/lib/cosmic";

export default async function MeetOurTeam() {
    const images = await getWebsiteImages();

    return (
        <section className="w-full">
            <div className="relative h-[240px] w-full md:h-[360px] lg:h-[480px]">
                <Image
                    src={images.homepageTeam || "/images/team.jpg"}
                    alt="BTCG team members posing together"
                    fill
                    unoptimized
                    sizes="100vw"
                    className="object-cover object-[50%_30%]"
                />
            </div>

            <div className="bg-btcg-brown px-6 py-10 lg:px-24 lg:py-14">
                <div className="mx-auto max-w-[1060px]">
                    <div className="mx-auto w-4/5">
                        <div className="flex items-center gap-6">
                            <h2 className="shrink-0 text-3xl font-semibold text-white lg:text-4xl">
                                <Link href="/team" className="hover:underline">
                                    Meet Our Team &gt;
                                </Link>
                            </h2>

                            <div
                                aria-hidden
                                className="h-[6px] flex-1 bg-btcg-red"
                            />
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