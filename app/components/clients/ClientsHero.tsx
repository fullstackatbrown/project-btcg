import type { Stat } from "./clients";

type ClientsHeroProps = {
  stats: Stat[];
};

export default function ClientsHero({ stats }: ClientsHeroProps) {
  return (
    <section className="bg-btcg-brown text-white">
      <div className="mx-auto max-w-[1260px] px-6 pt-10 pb-12 lg:px-[72px] lg:pt-14 lg:pb-16">
        <div className="mx-auto w-4/5">
          <h1 className="text-3xl font-semibold sm:text-4xl lg:text-[48px] lg:leading-tight">
            Our Clients
          </h1>

          <p className="mt-4 text-base leading-7 sm:text-lg lg:mt-6 lg:text-[22px] lg:leading-[34px]">
            We are proud to have partnered with startups and organizations across AI, healthcare,
            consumer products, and the nonprofit world. Our work ranges from go-to-market strategy
            and market research to building custom tools, and it shows in launches, new markets,
            and growth for the teams we work with.
          </p>

          <ul
            role="list"
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-10 lg:gap-5"
          >
            {stats.map((stat) => (
              <li
                key={stat.label}
                className="flex flex-col justify-center rounded-[10px] bg-btcg-surface p-5 text-black lg:min-h-[135px] lg:px-6"
              >
                <p className="text-3xl font-semibold text-btcg-accent lg:text-[44px] lg:leading-none">
                  {stat.value}
                </p>

                <p className="mt-2 text-base lg:mt-3 lg:text-xl">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}