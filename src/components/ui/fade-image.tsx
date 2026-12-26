"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * next/image that fades in from a soft blur once it has loaded (globals.css,
 * img[data-fade]). Use it for pictures below the fold, not for the hero.
 */
export function FadeImage({ alt, onLoad, ...props }: React.ComponentProps<typeof Image>) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      {...props}
      alt={alt}
      data-fade=""
      data-loaded={loaded ? "" : undefined}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
    />
  );
}
