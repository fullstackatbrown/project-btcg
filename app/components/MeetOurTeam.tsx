import Image from "next/image";
import Link from "next/link";
import { getWebsiteImages } from "@/lib/cosmic";

export default async function MeetOurTeam() {
  const images = await getWebsiteImages();

  return (
    <section className="w-full">
      <div className="relative h-[260px] w-full md:h-[360px] lg:h-[460px]">
        <Image
          src={images.homepageTeam || "/images/team.jpg"}
          alt="BTCG team members posing together"
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-[50%_32%]"
        />
      </div>

      <div className="bg-btcg-brown px-6 py-10 lg:px-[72px] lg:py-12">
        <div className="mx-auto w-full max-w-[1000px]">
          <div className="flex items-center gap-6 lg:gap-8">
            <h2 className="shrink-0 text-2xl font-semibold text-white lg:text-[32px] lg:leading-tight">
              <Link href="/team" className="hover:underline">
                Meet Our Team &gt;
              </Link>
            </h2>

            <div
              aria-hidden
              className="h-[5px] flex-1 bg-btcg-red"
            />
          </div>

          <p className="mt-5 text-base leading-7 text-white lg:mt-6 lg:text-xl lg:leading-8">
            BTCG fosters a collaborative community of like-minded yet
            diverse peers who share a passion for using technology to
            drive meaningful impact.
          </p>

          <div className="mt-5 flex justify-end">
            <Link
              href="/team"
              className="text-base text-white underline underline-offset-4 hover:text-btcg-sand lg:text-lg"
            >
              learn more &gt;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}