import { createCn } from "cn/config";

/**
 * Class-name merging for Tailwind. The site's own type sizes (globals.css)
 * are registered as font sizes, so `text-body` and `text-white` no longer
 * count as a conflict: without this, cn kept the colour and dropped the size.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "hero", "heading", "section", "subheading", "panel", "title", "body", "small", "caption", "eyebrow"] }],
    },
  },
});
