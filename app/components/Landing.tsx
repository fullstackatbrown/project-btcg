import Image from "next/image";
import Link from "next/link";
import { getWebsiteImages } from "@/lib/cosmic";

export default async function Landing() {
  const images = await getWebsiteImages();

  return (
    <>
      <section className="relative h-[calc(100dvh-80px)] w-full overflow-hidden lg:h-[calc(100dvh-104px)]">
        <Image
          src={images.homepageHero || "/images/hero.jpg"}
          alt="BTCG members posing together"
          fill
          preload
          unoptimized
          sizes="100vw"
          className="object-cover object-[50%_35%]"
        />

        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(183,39,41,0)_44.231%,#720e0e_96.635%)]"
        />

        <div className="absolute inset-x-0 bottom-4 flex -translate-x-[12px] items-start justify-center px-4 md:-translate-x-[24px] lg:bottom-6 lg:-translate-x-[32px]">
          <Image
            src="/images/btcg-bear.png"
            alt=""
            width={443}
            height={271}
            loading="eager"
            className="h-[74px] w-[120px] shrink-0 object-fill md:h-[159px] md:w-[260px] lg:h-[214px] lg:w-[350px]"
          />

          <h1 className="-ml-3 mt-2 text-[18px] leading-[22px] font-medium whitespace-nowrap text-white md:-ml-7 md:mt-4 md:text-[32px] md:leading-[38px] lg:-ml-9 lg:mt-5 lg:text-[40px] lg:leading-[46px]">
            Brown
            <br />
            Technology
            <br />
            Consulting Group
          </h1>
        </div>
      </section>

      <section className="bg-white px-6 py-10 lg:px-[72px] lg:py-14">
        <div className="mx-auto w-full max-w-[1000px]">
          <p className="text-xl leading-8 font-semibold text-black md:text-2xl md:leading-9 lg:text-[30px] lg:leading-[42px]">
            A student-run organization that prepares members for careers at
            the intersection of business and technology.
          </p>

          <div className="mt-5 flex justify-end">
            <Link
              href="/contact"
              className="text-base text-btcg-ink underline underline-offset-4 hover:text-btcg-red lg:text-lg"
            >
              learn more &gt;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}