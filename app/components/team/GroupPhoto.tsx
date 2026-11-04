import Image from "next/image";

type GroupPhotoProps = {
  src?: string;
};

export default function GroupPhoto({ src }: GroupPhotoProps) {
  return (
    <div className="relative aspect-[1212/852] w-full overflow-hidden bg-btcg-card">
      {src && (
        <Image
          src={src}
          alt="The BTCG team"
          fill
          sizes="(min-width: 1260px) 1212px, calc(100vw - 48px)"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
      )}
    </div>
  );
}
