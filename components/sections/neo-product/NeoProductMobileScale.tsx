"use client";

import { useEffect } from "react";

/**
 * Scales the 393px mobile layout proportionally across 394px–767.98px
 * ("mobile, everything bigger") while leaving 768px–1279.98px to the
 * root desktop scaler in app/layout.tsx ("desktop, everything smaller").
 */
export default function NeoProductMobileScale() {
  useEffect(() => {
    const syncZoom = () => {
      const vw = window.innerWidth;
      if (vw > 393 && vw < 768) {
        document.documentElement.style.zoom = String(vw / 393);
      } else if (vw >= 768 && vw < 1280) {
        document.documentElement.style.zoom = String(vw / 1440);
      } else {
        document.documentElement.style.zoom = "";
      }
    };

    syncZoom();
    window.addEventListener("resize", syncZoom);
    return () => {
      window.removeEventListener("resize", syncZoom);
      const vw = window.innerWidth;
      document.documentElement.style.zoom =
        vw >= 768 && vw < 1280 ? String(vw / 1440) : "";
    };
  }, []);

  return null;
}
