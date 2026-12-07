import { cn } from "@/lib/utils";

const logoSrc = "/assets/360-real-estate-logo.png";

type LogoProps = Omit<React.ComponentProps<"img">, "src" | "alt"> & {
  alt?: string;
};

export function Logo({ alt = "360 Real Estate Agents Sri Lanka", className, ...props }: LogoProps) {
  return (
    <img
      src={logoSrc}
      alt={alt}
      width={406}
      height={135}
      className={cn("block h-auto max-w-full object-contain", className)}
      {...props}
    />
  );
}
