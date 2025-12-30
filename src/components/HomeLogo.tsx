 "use client";

import React from "react";

import { cn } from "../lib/cn";

type HomeLogoProps = {
  className?: string;
  alt?: string;
};

export function HomeLogo({ className, alt = "AG Roof Line" }: HomeLogoProps) {
  const [src, setSrc] = React.useState("/ag-roof-line-logo.webp");
  return (
    <img
      src={src}
      alt={alt}
      className={cn("h-12 w-auto", className)}
      loading="eager"
      decoding="async"
      onError={() => {
        // Fallbacks: webp -> png -> jpg -> svg (always present in repo)
        if (src.endsWith(".webp")) setSrc("/ag-roof-line-logo.png");
        else if (src.endsWith(".png")) setSrc("/ag-roof-line-logo.jpg");
        else if (src.endsWith(".jpg")) setSrc("/ag-roof-line-logo.svg");
      }}
    />
  );
}


