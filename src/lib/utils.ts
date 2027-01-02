import { createCn } from "cn/config";

/**
 * Class-name merging for Tailwind. The site's own type sizes (globals.css)
 * are registered as font sizes, so `text-body` and `text-white` no longer
 * count as a conflict: without this, cn kept the colour and dropped the size.
 * text-outline gets its own group for the same reason.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "hero", "heading", "section", "feature", "subheading", "panel", "title", "body", "small", "caption", "eyebrow", "micro", "ui", "dash-title", "stat"] }],
      // The outline text utility (globals.css) is its own group, so it sits beside a text colour.
      "text-outline": ["text-outline"],
    },
  },
});
