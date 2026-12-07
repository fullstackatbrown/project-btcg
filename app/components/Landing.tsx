import Image from "next/image";
import Link from "next/link";
import { getWebsiteImages } from "@/lib/cosmic";

export default async function Landing() {
  const images = await getWebsiteImages();

  return (
    <>
      <section className="relative h-[520px] w-full overflow-hidden md:h-[640px] lg:h-auto lg:aspect-[1440/811]">
        <Image
          src={images.homepageHero || "/images/hero.jpg"}
          alt="BTCG members posing together"
          fill
          preload
          unoptimized
          sizes="100vw"
          className="object-cover object-top"
        />

        {/* Red gradient overlay */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(183,39,41,0)_44.231%,#720e0e_96.635%)]"
        />

        {/* BTCG logo and title */}
        <div className="absolute inset-x-0 bottom-3 flex -translate-x-[14px] items-start justify-center px-4 md:-translate-x-[28px] lg:bottom-[22px] lg:-translate-x-[39px]">
          <Image
            src="/images/btcg-bear.png"
            alt=""
            width={443}
            height={271}
            loading="eager"
            className="h-[98px] w-[160px] shrink-0 object-fill md:h-[196px] md:w-[320px] lg:h-[271px] lg:w-[443px]"
          />

          <h1 className="-ml-4 mt-[9px] text-[22px] leading-[26px] font-medium whitespace-nowrap text-white md:-ml-8 md:mt-[17px] md:text-[38px] md:leading-[44px] lg:-ml-[45px] lg:mt-6 lg:text-5xl lg:leading-[55px]">
            Brown
            <br />
            Technology
            <br />
            Consulting Group
          </h1>
        </div>
      </section>

      <section className="px-6 pt-14 pb-16 lg:pt-[98px] lg:pb-[121px]">
        <div className="mx-auto w-4/5">
          <p className="text-2xl leading-8 font-semibold text-black md:text-3xl md:leading-10 lg:text-[42px] lg:leading-[52px]">
            A student-run organization that prepares members for careers at the intersection of
            business and technology.
          </p>

          <div className="mt-1 flex justify-end lg:-mt-[22px]">
            <Link
              href="/contact"
              className="text-lg leading-[60px] text-btcg-ink underline decoration-from-font underline-offset-auto hover:text-btcg-red lg:text-2xl"
            >
              learn more &gt;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}