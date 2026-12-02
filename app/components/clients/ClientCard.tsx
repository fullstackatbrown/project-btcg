import Image from "next/image";
import type { Client } from "./clients";

type ClientCardProps = {
  client: Client;
};

export default function ClientCard({ client }: ClientCardProps) {
  const { name, year, description, image } = client;

  return (
    <article className="h-full rounded-xl bg-white p-6 lg:p-13 lg:pb-[83px]">
      <div className="relative aspect-[420/294] w-full overflow-hidden lg:max-w-[420px] rounded-sm bg-btcg-image">
        {image && (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 420px, 100vw"
            className="object-cover"
          />
        )}
      </div>
      <h2 className="mt-6 text-2xl font-bold wrap-break-word text-btcg-brown lg:mt-[52px] lg:text-[40px] lg:leading-tight">
        {name}
      </h2>
      <p className="mt-2 text-lg text-btcg-year lg:mt-[19px] lg:text-[30px] lg:leading-10">
        {year}
      </p>
      <p className="mt-1 max-w-[420px] text-base wrap-break-word text-black lg:mt-[9px] lg:text-lg lg:leading-7">
        {description}
      </p>
    </article>
  );
}
