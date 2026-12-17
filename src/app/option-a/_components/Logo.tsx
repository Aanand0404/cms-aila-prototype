"use client";

import { useState } from "react";

const LOGO_SRC = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/aila-logo.png`;

/**
 * AILA logo for the Option A sidebar and login. Loads public/aila-logo.png and falls back
 * to a text wordmark if the file is missing or fails to load.
 */
export function Logo({ height = 22, showProduct = true }: { height?: number; showProduct?: boolean }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="flex items-center gap-2">
      {failed ? (
        <span className="font-bold tracking-[0.12em] text-white" style={{ fontSize: Math.round(height * 0.9) }}>
          AILA
        </span>
      ) : (
        // Plain img: static export, base-path-prefixed src, onError fallback.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={LOGO_SRC}
          alt="AILA"
          height={height}
          width={Math.round(height * 4.7)}
          style={{ height, width: "auto" }}
          onError={() => setFailed(true)}
        />
      )}
      {showProduct && <span className="text-[11px] font-medium uppercase tracking-wider text-sidebar-muted">CMS</span>}
    </span>
  );
}
