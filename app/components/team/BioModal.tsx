"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import type { Member } from "./members";

type BioModalProps = {
  member: Member;
  open: boolean;
  onClose: () => void;
};

export default function BioModal({ member, open, onClose }: BioModalProps) {
  const { name, role, classYear, photo, bio, email } = member;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) return;

    //prevent page scrolling
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target == dialogRef.current) onClose();
      }}
      className="m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[840px] overflow-y-auto rounded-[18px] bg-white p-0 font-jakarta text-btcg-brown backdrop:bg-black/75"
    >
      <div className="grid gap-6 p-6 md:grid-cols-[minmax(0,330px)_minmax(0,1fr)] md:gap-9 md:p-9">
        <div className="relative aspect-[440/500] w-full overflow-hidden rounded-xl bg-btcg-placeholder max-md:max-h-[50dvh]">
          {photo && (
            <Image
              src={photo}
              alt={`Headshot of ${name}`}
              fill
              sizes="(min-width: 768px) 330px, 100vw"
              className="object-cover"
            />
          )}
        </div>

        <div className="min-w-0">
          <div className="flex items-start justify-between gap-4">
            <h2
              id={headingId}
              className="text-[32px] leading-tight font-bold wrap-break-word md:text-[33px]"
            >
              {name}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-btcg-cream text-btcg-brown transition-colors hover:bg-btcg-page focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-btcg-crimson"
            >
              <svg aria-hidden viewBox="0 0 12 12" className="size-[9px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M1 1l10 10M11 1L1 11" />
              </svg>
            </button>
          </div>

          <p className="mt-2 text-lg font-semibold text-btcg-crimson md:mt-[5px] md:text-[16.5px]">
            {classYear ? `${role}, Class of ${classYear}` : role}
          </p>

          <div aria-hidden className="mt-4 flex items-center gap-1.5 md:mt-[13px]">
            <span className="h-0.5 w-9 rounded-full bg-btcg-crimson" />
            <span className="size-[7px] rounded-full bg-btcg-crimson" />
            <span className="h-0.5 w-9 rounded-full bg-btcg-crimson" />
          </div>

          {bio && (
            <p className="mt-5 text-base leading-7 whitespace-pre-line wrap-break-word text-btcg-body md:mt-4 md:text-[13.5px] md:leading-[22.5px]">
              {bio}
            </p>
          )}

          {email && (
            <>
              <h3 className="mt-6 text-xl font-bold md:mt-4 md:text-[16.5px]">Contact Information</h3>
              <a
                href={`mailto:${email}`}
                className="mt-4 block rounded-xl bg-btcg-cream px-6 py-[15px] text-base md:rounded-[9px] md:px-[18px] md:py-[11px] wrap-break-word transition-colors hover:bg-btcg-page focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-btcg-crimson md:mt-4 md:text-[13.5px]"
              >
                {email}
              </a>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
