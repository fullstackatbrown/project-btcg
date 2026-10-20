import Image from "next/image";
import type { Member } from "./members";

type MemberCardProps = {
  member: Member;
};

export default function MemberCard({ member }: MemberCardProps) {
  const { name, role, photo } = member;

  return (
    <article className="h-full rounded-[20px] bg-btcg-card p-6 xl:p-9 xl:pb-12">
      <div className="relative aspect-[300/316] w-full overflow-hidden rounded-2xl bg-btcg-placeholder">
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
      <h3 className="mt-6 text-2xl font-bold wrap-break-word text-black lg:mt-7 lg:text-[28px] lg:leading-tight xl:text-4xl xl:leading-tight">
        {name}
      </h3>
      <p className="mt-2 text-lg font-medium wrap-break-word text-btcg-muted lg:text-xl">
        {role}
      </p>
    </article>
  );
}
