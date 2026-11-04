import Image from "next/image";
import type { Member } from "./members";

type MemberCardProps = {
  member: Member;
};

export default function MemberCard({ member }: MemberCardProps) {
  const { name, role, photo } = member;

  return (
    <article className="h-full rounded-[20px] bg-btcg-card p-6 font-jakarta xl:px-[33px] xl:pt-[34px] xl:pb-[54px]">
      <div className="relative aspect-[302/318] w-full overflow-hidden rounded-2xl bg-btcg-placeholder">
        {photo && (
          <Image
            src={photo}
            alt={`Headshot of ${name}`}
            fill
            sizes="(min-width: 1024px) 308px, (min-width: 640px) 45vw, 100vw"
            className="object-cover"
          />
        )}
      </div>
      <h3 className="mt-6 text-2xl font-bold wrap-break-word text-black lg:mt-5 lg:text-[28px] lg:leading-tight xl:text-4xl xl:leading-tight">
        {name}
      </h3>
      <p className="mt-2 text-lg font-medium wrap-break-word text-btcg-muted lg:mt-3.5 lg:text-xl xl:text-[26px] xl:leading-[1.25]">
        {role}
      </p>
    </article>
  );
}
