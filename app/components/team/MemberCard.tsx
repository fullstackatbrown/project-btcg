"use client";

import Image from "next/image";
import { useState } from "react";
import BioModal from "./BioModal";
import type { Member } from "./members";

type MemberCardProps = {
  member: Member;
};

export default function MemberCard({ member }: MemberCardProps) {
  const { name, role, classYear, photo, bio } = member;
  const [bioOpen, setBioOpen] = useState(false);

  return (
    <article className="group h-full rounded-2xl border border-btcg-page bg-white p-[23px] pb-5 font-jakarta hover:border-btcg-crimson hover:shadow-[0_0_0_1px_var(--color-btcg-crimson),0_16px_32px_-8px_rgb(54_35_29/0.25)] has-[[aria-haspopup]:focus-visible]:border-btcg-crimson has-[[aria-haspopup]:focus-visible]:shadow-[0_0_0_1px_var(--color-btcg-crimson),0_16px_32px_-8px_rgb(54_35_29/0.25)]">
      <div className="relative aspect-[320/340] w-full overflow-hidden rounded-xl bg-btcg-placeholder">
        {photo && (
          <Image
            src={photo}
            alt={`Headshot of ${name}`}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw"
            className="object-cover object-[50%_20%]"
          />
        )}

        {bio && (
          <>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-linear-to-b from-btcg-brown/80 to-transparent opacity-0 group-hover:opacity-100 group-has-[[aria-haspopup]:focus-visible]:opacity-100"
            />
            <button
              type="button"
              onClick={() => setBioOpen(true)}
              aria-haspopup="dialog"
              className="absolute bottom-[25px] left-[22px] inline-flex h-[37px] items-center gap-2 rounded-full bg-btcg-crimson pr-[18px] pl-[19px] text-base font-medium text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View bio
              <span className="sr-only"> for {name}</span>
              <svg aria-hidden viewBox="0 0 12 10" className="h-2.5 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 5h10M7 1l4 4-4 4" />
              </svg>
            </button>
          </>
        )}
      </div>

      <h3 className="mt-[21px] text-[28px] leading-tight font-bold wrap-break-word text-btcg-brown">
        {name}
      </h3>
      <p className="mt-[3px] text-lg font-semibold wrap-break-word text-btcg-crimson">{role}</p>
      {classYear && <p className="mt-0.5 text-base text-btcg-subtle">Class of {classYear}</p>}

      {bio && <BioModal member={member} open={bioOpen} onClose={() => setBioOpen(false)} />}
    </article>
  );
}
