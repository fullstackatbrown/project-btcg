import Image from "next/image";
import type { Client } from "./clients";

type ClientCardProps = {
  client: Client;
};

export default function ClientCard({ client }: ClientCardProps) {
  const { name, year, semester, description, image, logo } = client;

  const picture = image ?? logo;
  const when = [semester, year].filter(Boolean).join(" ");

  return (
    <article className="h-full rounded-xl bg-white p-5 lg:p-6">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-btcg-image">
        {picture ? (
          <Image
            src={picture}
            alt={name}
            fill
            unoptimized
            sizes="(min-width: 1024px) 340px, (min-width: 768px) 50vw, 100vw"
            className="object-contain p-5"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center p-4 text-center text-xl font-semibold text-btcg-brown">
            {name}
          </span>
        )}
      </div>

      <h2 className="mt-5 text-xl font-bold wrap-break-word text-btcg-brown lg:text-2xl lg:leading-tight">
        {name}
      </h2>

      <p className="mt-2 text-base text-btcg-year lg:text-lg">
        {when}
      </p>

      {description && (
        <p className="mt-2 text-sm leading-6 wrap-break-word text-black lg:text-base">
          {description}
        </p>
      )}
    </article>
  );
}