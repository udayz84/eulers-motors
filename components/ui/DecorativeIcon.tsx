import type { CSSProperties } from "react";

/**
 * Renders a purely decorative icon or vector graphic via CSS background-image
 * inside an `aria-hidden` span so assistive technologies and SEO image audits
 * only inspect meaningful content `<img>` elements.
 */
export default function DecorativeIcon({
  src,
  className = "",
  fit = "fill",
  style,
}: {
  src: string;
  className?: string;
  fit?: "fill" | "contain" | "cover";
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      className={`bg-graphic shrink-0 bg-center bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url("${src}")`,
        backgroundSize: fit === "fill" ? "100% 100%" : fit,
        ...style,
      }}
    />
  );
}
