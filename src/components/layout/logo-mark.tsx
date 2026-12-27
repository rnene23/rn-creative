import { useId } from "react";
import { cn } from "@/lib/utils";

// Shapes of public/images/logo-icon-on-dark.svg, back to front.
const SHAPES = [
  { d: "M61 122.029L106.139 80.9993L366.092 366.986L284 366.986L61 122.029Z", fill: "#879603" }, // back diagonal (olive)
  { d: "M61 122L61 61L274 61L274 122L61 122Z", fill: "#caf402" }, // top bar
  { d: "M61 245L61 184L277 184L277 245L61 245Z", fill: "#caf402" }, // middle bar
  { d: "M276.513 61C326.992 61 367.914 102.207 367.914 153.038C367.914 203.869 326.992 245.076 276.513 245.076C236.822 245.076 203.042 219.599 190.415 184H276C293.121 184 307 170.121 307 153C307 135.879 293.121 122 276 122H190.441C203.089 86.4405 236.85 61.0001 276.513 61Z", fill: "#caf402" }, // bowl
  { d: "M254.104 367H172.006L61 245V183.998H87.7607L254.104 367Z", fill: "#caf402" }, // front leg
];
const LIME = SHAPES[1].fill;
// Layers for putting a photo inside the R: the long diagonal crosses in front of it.
const LAYERS = {
  all: SHAPES,
  back: SHAPES.slice(1),
  front: [{ ...SHAPES[0], fill: LIME }],
};

type LogoMarkProps = {
  className?: string;
  /** Darken towards the bottom, as on the contact panel in the design. */
  shaded?: boolean;
  /**
   * all: the whole R. back and front split it around a photo: back is
   * everything but the long diagonal, front is that diagonal in lime.
   * Every layer uses the same box, so stacked layers line up.
   */
  layer?: keyof typeof LAYERS;
  /** lime: the brand colours. ink: one raised-ink shape (--ink-raised), for a quiet R on the ink panel. */
  tone?: "lime" | "ink";
};

/** The R icon on its own, cropped to the artwork. Decorative. */
export function LogoMark({ className, shaded = false, layer = "all", tone = "lime" }: LogoMarkProps) {
  const id = useId();
  const shapes = LAYERS[layer];
  const shadeId = `${id}-shade`;
  const clipId = `${id}-clip`;

  return (
    <svg viewBox="61 61 307 306" aria-hidden="true" className={cn("h-auto", className)}>
      {shaded ? (
        <defs>
          {/* Linear fade measured from the design. One box for every layer, so they shade alike. */}
          <linearGradient id={shadeId} gradientUnits="userSpaceOnUse" x1="0" y1="61" x2="0" y2="367">
            <stop offset="0" stopColor="#151515" stopOpacity="0" />
            <stop offset="1" stopColor="#151515" stopOpacity="0.43" />
          </linearGradient>
          {/* Union of the shapes, so overlaps are shaded once. */}
          <clipPath id={clipId}>
            {shapes.map((shape) => (
              <path key={shape.d} d={shape.d} />
            ))}
          </clipPath>
        </defs>
      ) : null}
      {shapes.map((shape) => (
        <path key={shape.d} d={shape.d} fill={tone === "ink" ? "var(--ink-raised)" : shape.fill} />
      ))}
      {shaded ? (
        <rect x="61" y="61" width="307" height="306" fill={`url(#${shadeId})`} clipPath={`url(#${clipId})`} />
      ) : null}
    </svg>
  );
}
