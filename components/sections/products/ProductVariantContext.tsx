"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

interface ProductVariantContextValue {
  selectedIndex: number;
  setSelectedIndex: (index: number) => void;
  selectedVariantName: string | null;
}

const ProductVariantContext = createContext<ProductVariantContextValue | null>(null);

export function toVariantSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ProductVariantProvider({
  variantNames,
  children,
}: {
  variantNames: string[];
  children: ReactNode;
}) {
  const [selectedIndex, setSelectedIndexState] = useState(0);

  // Sync initial selection from ?variant=<slug> when present in the URL
  useEffect(() => {
    if (typeof window === "undefined" || variantNames.length === 0) return;
    const param = new URLSearchParams(window.location.search).get("variant");
    if (!param) return;
    const matched = variantNames.findIndex((name) => toVariantSlug(name) === param.toLowerCase());
    if (matched >= 0) {
      setSelectedIndexState(matched);
    }
  }, [variantNames]);

  const setSelectedIndex = useCallback(
    (index: number) => {
      const safe = Math.min(Math.max(index, 0), Math.max(variantNames.length - 1, 0));
      setSelectedIndexState(safe);
      if (typeof window !== "undefined" && variantNames[safe]) {
        const url = new URL(window.location.href);
        url.searchParams.set("variant", toVariantSlug(variantNames[safe]));
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      }
    },
    [variantNames]
  );

  const safeIndex = Math.min(selectedIndex, Math.max(variantNames.length - 1, 0));
  const selectedVariantName = variantNames[safeIndex] ?? null;

  return (
    <ProductVariantContext.Provider
      value={{ selectedIndex: safeIndex, setSelectedIndex, selectedVariantName }}
    >
      {children}
    </ProductVariantContext.Provider>
  );
}

export function useProductVariant() {
  return useContext(ProductVariantContext);
}
