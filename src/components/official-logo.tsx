import Image from "next/image";
import greyHorizontal from "@/assets/brand/original/logo-christchurch-gris-H-01.png";
import greyVertical from "@/assets/brand/original/logo-christchurch-gris-V-01.png";
import whiteHorizontal from "@/assets/brand/original/logo-christchurch-blanc-H.png";
import whiteVertical from "@/assets/brand/original/logo-christchurch-blanc-V.png";

const logoAssets = {
  "grey-horizontal": greyHorizontal,
  "grey-vertical": greyVertical,
  "white-horizontal": whiteHorizontal,
  "white-vertical": whiteVertical,
} as const;

export type OfficialLogoVariant = keyof typeof logoAssets;

export function OfficialLogo({
  variant,
  className,
  preload = false,
  loading,
  sizes,
}: {
  variant: OfficialLogoVariant;
  className?: string;
  preload?: boolean;
  loading?: "eager" | "lazy";
  sizes?: string;
}) {
  return (
    <Image
      src={logoAssets[variant]}
      alt=""
      className={className}
      data-logo={variant}
      draggable={false}
      preload={preload}
      loading={loading}
      sizes={sizes}
    />
  );
}
