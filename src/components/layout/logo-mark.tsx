import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * The lime R icon on its own, cropped to the artwork. Built from
 * public/images/logo-icon-on-dark.svg. Decorative by default.
 */
type LogoMarkProps = {
  className?: string;
  /** Darken towards the bottom, as on the contact panel in the design. */
  shaded?: boolean;
};

export function LogoMark({ className, shaded = false }: LogoMarkProps) {
  const id = useId();
  const shadeId = `${id}-shade`;
  const clipId = `${id}-clip`;
  return (
    <svg viewBox="61 61 307 306" aria-hidden="true" className={cn("h-auto", className)}>
      {shaded ? (
        <defs>
          <linearGradient id={shadeId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.35" stopColor="#151515" stopOpacity="0" />
            <stop offset="1" stopColor="#151515" stopOpacity="0.4" />
          </linearGradient>
          {/* Union of all shapes, so overlaps are shaded once. */}
          <clipPath id={clipId}>
            {SHADE_PATHS.map((d) => (
              <path key={d.slice(0, 24)} d={d} />
            ))}
          </clipPath>
        </defs>
      ) : null}
      <path d="M61 122.029L106.139 80.9993L366.092 366.986L284 366.986L61 122.029Z" fill="#879603" />
      <path d="M61 122L61 61L274 61L274 122L61 122Z" fill="#caf402" />
      <path d="M61 245L61 184L277 184L277 245L61 245Z" fill="#caf402" />
      <path d="M276.513 61C326.992 61 367.914 102.207 367.914 153.038C367.914 203.869 326.992 245.076 276.513 245.076C236.822 245.076 203.042 219.599 190.415 184H276C293.121 184 307 170.121 307 153C307 135.879 293.121 122 276 122H190.441C203.089 86.4405 236.85 61.0001 276.513 61Z" fill="#caf402" />
      <path d="M254.104 367H172.006L61 245V183.998H87.7607L254.104 367Z" fill="#caf402" />
      {shaded ? (
        <rect
          x="61"
          y="61"
          width="307"
          height="306"
          fill={`url(#${shadeId})`}
          clipPath={`url(#${clipId})`}
        />
      ) : null}
    </svg>
  );
}

// Same shapes as above, used as the clip for the shade.
const SHADE_PATHS = [
  "M61 122.029L106.139 80.9993L366.092 366.986L284 366.986L61 122.029Z",
  "M61 122L61 61L274 61L274 122L61 122Z",
  "M61 245L61 184L277 184L277 245L61 245Z",
  "M276.513 61C326.992 61 367.914 102.207 367.914 153.038C367.914 203.869 326.992 245.076 276.513 245.076C236.822 245.076 203.042 219.599 190.415 184H276C293.121 184 307 170.121 307 153C307 135.879 293.121 122 276 122H190.441C203.089 86.4405 236.85 61.0001 276.513 61Z",
  "M254.104 367H172.006L61 245V183.998H87.7607L254.104 367Z",
];
