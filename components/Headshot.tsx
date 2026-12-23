import Image from "next/image";

export default function Headshot({ sizes, className = "" }: { sizes: string; className?: string }) {
  return (
    <div className={`relative aspect-[4/5] overflow-hidden bg-hairline ${className}`}>
      <Image
        src="/headshot-navy.jpg"
        alt="Maria Sanchez Otero"
        fill
        sizes={sizes}
        className="object-cover object-[50%_30%]"
        priority
      />
    </div>
  );
}
