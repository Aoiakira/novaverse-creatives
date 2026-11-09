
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
  "/images/lab/object.webp": {
    width: 1536,
    height: 1024,
    variants: [
      { width: 480, src: "/images/lab/object-480.webp" },
      { width: 768, src: "/images/lab/object-768.webp" },
      { width: 1100, src: "/images/lab/object-1100.webp" },
      { width: 1536, src: "/images/lab/object-1536.webp" },
    ],
  },

  "/images/lab/material-study.webp": {
    width: 1536,
    height: 1024,
    variants: [
      { width: 480, src: "/images/lab/material-study-480.webp" },
      { width: 768, src: "/images/lab/material-study-768.webp" },
      { width: 1100, src: "/images/lab/material-study-1100.webp" },
      { width: 1536, src: "/images/lab/material-study-1536.webp" },
    ],
  },

  "/images/gallery/bsnl.webp": {
    width: 1302,
    height: 868,
    variants: [
      { width: 480, src: "/images/gallery/bsnl-480.webp" },
      { width: 768, src: "/images/gallery/bsnl-768.webp" },
      { width: 1100, src: "/images/gallery/bsnl-1100.webp" },
      { width: 1302, src: "/images/gallery/bsnl-1302.webp" },
    ],
  },

  "/images/gallery/therasim.webp": {
    width: 1302,
    height: 868,
    variants: [
      { width: 480, src: "/images/gallery/therasim-480.webp" },
      { width: 768, src: "/images/gallery/therasim-768.webp" },
      { width: 1100, src: "/images/gallery/therasim-1100.webp" },
      { width: 1302, src: "/images/gallery/therasim-1302.webp" },
    ],
  },

  "/images/home/typewriter.webp": {
    width: 1302,
    height: 1302,
    variants: [
      { width: 480, src: "/images/home/typewriter-480.webp" },
      { width: 768, src: "/images/home/typewriter-768.webp" },
      { width: 1100, src: "/images/home/typewriter-1100.webp" },
      { width: 1302, src: "/images/home/typewriter-1302.webp" },
    ],
  },

  "/images/gallery/luminance.webp": {
    width: 1301,
    height: 732,
    variants: [
      { width: 480, src: "/images/gallery/luminance-480.webp" },
      { width: 768, src: "/images/gallery/luminance-768.webp" },
      { width: 1100, src: "/images/gallery/luminance-1100.webp" },
      { width: 1301, src: "/images/gallery/luminance-1301.webp" },
    ],
  },

  "/images/gallery/motherboard.webp": {
    width: 1920,
    height: 1080,
    variants: [
      { width: 480, src: "/images/gallery/motherboard-480.webp" },
      { width: 768, src: "/images/gallery/motherboard-768.webp" },
      { width: 1100, src: "/images/gallery/motherboard-1100.webp" },
      { width: 1920, src: "/images/gallery/motherboard-1920.webp" },
    ],
  },

  "/images/gallery/sound-mixer.webp": {
    width: 1920,
    height: 1080,
    variants: [
      { width: 480, src: "/images/gallery/sound-mixer-480.webp" },
      { width: 768, src: "/images/gallery/sound-mixer-768.webp" },
      { width: 1100, src: "/images/gallery/sound-mixer-1100.webp" },
      { width: 1920, src: "/images/gallery/sound-mixer-1920.webp" },
    ],
  },

  "/images/gallery/polaroid.webp": {
    width: 1920,
    height: 1080,
    variants: [
      { width: 480, src: "/images/gallery/polaroid-480.webp" },
      { width: 768, src: "/images/gallery/polaroid-768.webp" },
      { width: 1100, src: "/images/gallery/polaroid-1100.webp" },
      { width: 1920, src: "/images/gallery/polaroid-1920.webp" },
    ],
  },

  "/images/gallery/enodeb.webp": {
  width: 1600,
  height: 899,
  variants: [
    { width: 480, src: "/images/gallery/enodeb-480.webp" },
    { width: 768, src: "/images/gallery/enodeb-768.webp" },
    { width: 1100, src: "/images/gallery/enodeb-1100.webp" },
    { width: 1600, src: "/images/gallery/enodeb.webp" },
  ],
},

  // WORK ARCHIVE

  "/images/work/bsnl.webp": {
    width: 1536,
    height: 1024,
    variants: [
      { width: 480, src: "/images/work/bsnl-480.webp" },
      { width: 768, src: "/images/work/bsnl-768.webp" },
      { width: 1100, src: "/images/work/bsnl-1100.webp" },
      { width: 1536, src: "/images/work/bsnl.webp" },
    ],
  },

  "/images/work/therasim.webp": {
    width: 1920,
    height: 1080,
    variants: [
      { width: 480, src: "/images/work/therasim-480.webp" },
      { width: 768, src: "/images/work/therasim-768.webp" },
      { width: 1100, src: "/images/work/therasim-1100.webp" },
      { width: 1536, src: "/images/work/therasim-1536.webp" },
      { width: 1920, src: "/images/work/therasim.webp" },
    ],
  },

  "/images/work/luminance.webp": {
    width: 1920,
    height: 1080,
    variants: [
      { width: 480, src: "/images/work/luminance-480.webp" },
      { width: 768, src: "/images/work/luminance-768.webp" },
      { width: 1100, src: "/images/work/luminance-1100.webp" },
      { width: 1536, src: "/images/work/luminance-1536.webp" },
      { width: 1920, src: "/images/work/luminance.webp" },
    ],
  },

  "/images/work/sound-mixer.webp": {
    width: 1920,
    height: 1080,
    variants: [
      { width: 480, src: "/images/work/sound-mixer-480.webp" },
      { width: 768, src: "/images/work/sound-mixer-768.webp" },
      { width: 1100, src: "/images/work/sound-mixer-1100.webp" },
      { width: 1536, src: "/images/work/sound-mixer-1536.webp" },
      { width: 1920, src: "/images/work/sound-mixer.webp" },
    ],
  },

  "/logo.webp": {
    width: 480,
    height: 267,
    variants: [
      { width: 120, src: "/logo-96.webp" },
      { width: 180, src: "/logo-180.webp" },
      { width: 256, src: "/logo-256.webp" },
    ],
  },
};

type Props = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet"
> & {
  src: string;
  sizes?: string;
};

export default function ResponsiveImage({
  src,
  sizes,
  width,
  height,
  ...props
}: Props) {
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
