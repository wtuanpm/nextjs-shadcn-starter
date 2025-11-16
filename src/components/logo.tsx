import Image from "next/image";

type LogoProps = {
  className?: string;
  width?: number;
  height?: number;
};

export function Logo({ className, width = 40, height = 40 }: LogoProps) {
  return (
    <Image
      src={"/images/logo.png"}
      alt="Fun Tech"
      width={width}
      height={height}
      className={className}
      priority
    />
  );
}
