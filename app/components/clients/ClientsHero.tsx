import type { Stat } from "./clients";

type ClientsHeroProps = {
  stats: Stat[];
};

export default function ClientsHero({ stats }: ClientsHeroProps) {
  return (
    <section className="bg-btcg-brown text-white">
      <div className="mx-auto max-w-[1260px] px-6 pt-14 pb-16 lg:px-[72px] lg:pt-[72px] lg:pb-[100px]">
        <div className="mx-auto w-4/5">
          <h1 className="text-4xl font-semibold sm:text-5xl lg:text-[60px] lg:leading-tight">
            Our Clients
          </h1>
          <p className="mt-6 text-lg leading-relaxed sm:text-xl lg:mt-8 lg:text-[32px] lg:leading-10">
            We are proud to have partnered with startups and organizations across AI, healthcare,
            consumer products, and the nonprofit world. Our work ranges from go-to-market strategy
            and market research to building custom tools, and it shows in launches, new markets,
            and growth for the teams we work with.
          </p>
          <ul
            role="list"
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-[60px] lg:gap-[22px]"
          >
            {stats.map((stat) => (
              <li
                key={stat.label}
                className="rounded-[10px] bg-btcg-surface p-5 text-black lg:min-h-[182px] lg:px-[26px] lg:pt-7"
              >
                <p className="text-4xl font-semibold text-btcg-accent lg:text-[60px] lg:leading-none">
                  {stat.value}
                </p>
                <p className="mt-2 text-lg lg:mt-4 lg:text-[30px]">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
