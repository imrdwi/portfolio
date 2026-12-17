import type { ComponentProps } from "react";
import Image from "next/image";
import { ImageLightbox } from "@/components/shared/image-lightbox";

// Case-study images go through next/image and open in a lightbox. The case-study page passes MdxImage to MDXRemote
// as both `img` (markdown images) and `Img` (JSX tags, which MDX 3 does not map through `img`).
export function MdxImage(props: ComponentProps<"img">) {
  const { src, alt, width, height, ...rest } = props;
  if (typeof src === "string" && width && height) {
    return (
      <ImageLightbox src={src} alt={alt ?? ""} width={Number(width)} height={Number(height)}>
        <Image
          src={src}
          alt={alt ?? ""}
          width={Number(width)}
          height={Number(height)}
          sizes="(max-width: 768px) 100vw, 768px"
          style={{ width: "100%", height: "auto" }}
          {...rest}
        />
      </ImageLightbox>
    );
  }
  // Fallback for images without dimensions (e.g. external).
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} decoding="async" {...rest} />;
}
