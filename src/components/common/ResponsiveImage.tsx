import type { ImgHTMLAttributes } from "react";

type Variant = {
  width: number;
  src: string;
};

type AssetDefinition = {
  width: number;
  height: number;
  variants: Variant[];
};

const responsiveAssets: Record<string, AssetDefinition> = {
  "/images/lab/object.webp": { width: 1536, height: 1024, variants: [{ width: 480, src: "/images/lab/object-480.webp" }, { width: 768, src: "/images/lab/object-768.webp" }, { width: 1100, src: "/images/lab/object-1100.webp" }, { width: 1536, src: "/images/lab/object-1536.webp" }] },
  "/images/lab/material-study.webp": { width: 1536, height: 1024, variants: [{ width: 480, src: "/images/lab/material-study-480.webp" }, { width: 768, src: "/images/lab/material-study-768.webp" }, { width: 1100, src: "/images/lab/material-study-1100.webp" }, { width: 1536, src: "/images/lab/material-study-1536.webp" }] },
  "/images/gallery/bsnl.webp": { width: 1302, height: 868, variants: [{ width: 480, src: "/images/gallery/bsnl-480.webp" }, { width: 768, src: "/images/gallery/bsnl-768.webp" }, { width: 1100, src: "/images/gallery/bsnl-1100.webp" }, { width: 1302, src: "/images/gallery/bsnl-1302.webp" }] },
  "/images/gallery/therasim.webp": { width: 1302, height: 868, variants: [{ width: 480, src: "/images/gallery/therasim-480.webp" }, { width: 768, src: "/images/gallery/therasim-768.webp" }, { width: 1100, src: "/images/gallery/therasim-1100.webp" }, { width: 1302, src: "/images/gallery/therasim-1302.webp" }] },
  "/images/home/typewriter.webp": { width: 1302, height: 1302, variants: [{ width: 480, src: "/images/home/typewriter-480.webp" }, { width: 768, src: "/images/home/typewriter-768.webp" }, { width: 1100, src: "/images/home/typewriter-1100.webp" }, { width: 1302, src: "/images/home/typewriter-1302.webp" }] },
  "/images/gallery/luminance.webp": { width: 1301, height: 732, variants: [{ width: 480, src: "/images/gallery/luminance-480.webp" }, { width: 768, src: "/images/gallery/luminance-768.webp" }, { width: 1100, src: "/images/gallery/luminance-1100.webp" }, { width: 1301, src: "/images/gallery/luminance-1301.webp" }] },
  "/logo.webp": { width: 256, height: 194, variants: [{ width: 96, src: "/logo-96.webp" }, { width: 180, src: "/logo-180.webp" }, { width: 256, src: "/logo-256.webp" }] },
};

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  src: string;
  sizes?: string;
};

/**
 * ResponsiveImage serves generated WebP candidates for the image assets
 * optimized in this pass. Unmapped assets gracefully retain their original src.
 */
export default function ResponsiveImage({ src, sizes, width, height, ...props }: Props) {
  const asset = responsiveAssets[src];
  const srcSet = asset?.variants
    .map((variant) => `${variant.src} ${variant.width}w`)
    .join(", ");

  return (
    <img
      src={src}
      srcSet={srcSet || undefined}
      sizes={srcSet ? (sizes ?? "100vw") : undefined}
      width={width ?? asset?.width}
      height={height ?? asset?.height}
      {...props}
    />
  );
}
