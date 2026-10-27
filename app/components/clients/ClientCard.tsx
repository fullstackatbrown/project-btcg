import Image from "next/image";
import type { Client } from "./clients";

type ClientCardProps = {
  client: Client;
};

export default function ClientCard({ client }: ClientCardProps) {
  const { name, year, description, image } = client;

  return (
    <article className="h-full rounded-2xl bg-btcg-surface p-6 lg:p-13 lg:pb-24">
      <div className="relative aspect-[440/290] w-full overflow-hidden bg-btcg-image">
        {image && (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 440px, 100vw"
            className="object-cover"
          />
        )}
      </div>
      <h2 className="mt-6 text-2xl font-bold wrap-break-word text-black lg:mt-[52px] lg:text-[40px] lg:leading-tight">
        {name}
      </h2>
      <p className="mt-2 text-lg text-black lg:mt-3 lg:text-[30px] lg:leading-10">
        {year}
      </p>
      <p className="text-lg wrap-break-word text-black lg:text-[30px] lg:leading-10">
        {description}
      </p>
    </article>
  );
}
