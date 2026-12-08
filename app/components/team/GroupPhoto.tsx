import Image from "next/image";

type GroupPhotoProps = {
  src?: string;
};

export default function GroupPhoto({ src }: GroupPhotoProps) {
  return (
    <div className="relative h-[30vh] w-full overflow-hidden rounded-xl md:h-[40vh] lg:h-[45vh] lg:max-h-[450px]">
      {src && (
        <Image
          src={src}
          alt="The BTCG team"
          fill
          unoptimized
          sizes="(min-width: 1260px) 1212px, calc(100vw - 48px)"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[50%_55%]"
        />
      )}
    </div>
  );
}