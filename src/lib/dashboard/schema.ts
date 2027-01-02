import { contentIconNames } from "@/content/icons";
import { jobKinds, projectKinds, projectServices, socialPlatforms } from "@/content/options";

/*
 * What each content file (src/content/data/*.json) holds, field by field. The dashboard draws its forms from these
 * and checks a document against them before it saves, so a form can never write a shape the pages do not expect.
 * Add a field to the JSON and here together.
 */

type Base = {
  key: string;
  label: string;
  hint?: string;
  /** null is allowed (shown as "Not set"). */
  nullable?: boolean;
  /** The key may be left out (shown with an Add button). */
  optional?: boolean;
  /** Full width in a two-column group. */
  wide?: boolean;
};

export type Field =
  | (Base & { kind: "text"; multiline?: boolean; mono?: boolean; placeholder?: string })
  | (Base & { kind: "number"; step?: number; min?: number; max?: number })
  | (Base & { kind: "boolean"; on?: string; off?: string })
  | (Base & { kind: "select"; options: readonly string[] })
  | (Base & { kind: "multi"; options: readonly string[] })
  | (Base & { kind: "icon" })
  /** An image path under public/, picked from public/images. */
  | (Base & { kind: "image" })
  | (Base & { kind: "tuple"; parts: readonly string[] })
  | (Base & { kind: "strings"; itemLabel?: string })
  | (Base & { kind: "group"; fields: Field[] })
  | (Base & {
      kind: "list";
      fields: Field[];
      /** The item key shown as the row's title. */
      titleKey: string;
      itemLabel: string;
      /** A new item's starting value. */
      blank: Record<string, unknown>;
      /** Fixed length: no add or remove (items matched by position). */
      fixed?: boolean;
    });

/** A tab of the editor: a title, a line of help, and the fields it shows (each a path into the document). */
export type Section = { id: string; title: string; description?: string; fields: Field[] };

export type DocumentKey = "site" | "home" | "about" | "contact" | "projects";

export type DocumentSpec = {
  key: DocumentKey;
  title: string;
  description: string;
  /** The public page it feeds, for "View page". */
  href: string;
  sections: Section[];
};

const text = (key: string, label: string, more: Partial<Extract<Field, { kind: "text" }>> = {}): Field => ({ kind: "text", key, label, ...more });
const area = (key: string, label: string, more: Partial<Extract<Field, { kind: "text" }>> = {}): Field => text(key, label, { multiline: true, wide: true, ...more });
const link = (key: string, label: string, more: Partial<Base> = {}): Field => ({
  kind: "group",
  key,
  label,
  ...more,
  fields: [text("label", "Label"), text("href", "Link", { mono: true })],
});
const picture = (key: string, label: string, more: Partial<Base> = {}): Field => ({
  kind: "group",
  key,
  label,
  wide: true,
  ...more,
  fields: [{ kind: "image", key: "src", label: "Image" }, area("alt", "Alt text", { hint: "What the picture shows, for screen readers." })],
});
const iconCards = (key: string, label: string, itemLabel: string): Field => ({
  kind: "list",
  key,
  label,
  itemLabel,
  titleKey: "title",
  wide: true,
  blank: { title: "", body: "", icon: "Shapes" },
  fields: [text("title", "Title"), { kind: "icon", key: "icon", label: "Icon" }, area("body", "Text")],
});

// ---------------------------------------------------------------- site.json

const site: DocumentSpec = {
  key: "site",
  title: "Settings",
  description: "Site name, navigation, contact email and social links",
  href: "/",
  sections: [
    {
      id: "general",
      title: "General",
      description: "Shown in the browser tab, search results and the footer.",
      fields: [
        text("name", "Site name"),
        text("tagline", "Tagline"),
        area("description", "Search description", { hint: "The default description for search engines and sharing." }),
        area("summary", "Footer summary"),
        text("location", "Location line"),
        { kind: "number", key: "copyrightYear", label: "Copyright year", min: 2000, max: 2100 },
        text("email", "Public email", { mono: true, wide: true, hint: "Used by the contact cards and every email link." }),
      ],
    },
    {
      id: "navigation",
      title: "Navigation",
      fields: [
        {
          kind: "list",
          key: "nav",
          label: "Header links",
          itemLabel: "link",
          titleKey: "label",
          wide: true,
          blank: { label: "", href: "/" },
          fields: [text("label", "Label"), text("href", "Link", { mono: true })],
        },
        link("cta", "Main button", { wide: true, hint: "The ink button in the header, menu, footer and project pages, and the For clients card on Contact. The link /contact#start-a-project opens the Start a project form." }),
      ],
    },
    {
      id: "social",
      title: "Social",
      fields: [
        {
          kind: "list",
          key: "social",
          label: "Profiles",
          itemLabel: "profile",
          titleKey: "label",
          wide: true,
          blank: { platform: "linkedin", label: "", href: null },
          fields: [
            { kind: "select", key: "platform", label: "Platform", options: socialPlatforms },
            text("label", "Label"),
            text("href", "Profile URL", { mono: true, nullable: true, wide: true, hint: "Not set: the icon shows as coming soon." }),
          ],
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------- home.json

const home: DocumentSpec = {
  key: "home",
  title: "Home",
  description: "Hero, selected work, services, case study, process and contact card",
  href: "/",
  sections: [
    {
      id: "hero",
      title: "Hero",
      fields: [
        {
          kind: "group",
          key: "hero.title",
          label: "Headline",
          wide: true,
          hint: "Reads: lead, highlight one, highlight two, tail.",
          fields: [text("lead", "Lead"), text("highlightOne", "Highlight one"), text("highlightTwo", "Highlight two"), text("tail", "Tail (outline)")],
        },
        area("hero.intro", "Intro"),
        link("hero.secondaryCta", "White button", { wide: true }),
        {
          kind: "group",
          key: "hero.compare",
          label: "Compare slider",
          wide: true,
          fields: [
            area("label", "Slider label", { hint: "Read out by screen readers." }),
            { kind: "number", key: "width", label: "Image width (px)", min: 1 },
            { kind: "number", key: "height", label: "Image height (px)", min: 1 },
            {
              kind: "group",
              key: "before",
              label: "Before",
              wide: true,
              fields: [{ kind: "image", key: "src", label: "Image" }, text("name", "Name"), area("alt", "Alt text")],
            },
            {
              kind: "group",
              key: "after",
              label: "After",
              wide: true,
              fields: [{ kind: "image", key: "src", label: "Image" }, text("name", "Name"), area("alt", "Alt text")],
            },
            {
              kind: "list",
              key: "notes",
              label: "Notes",
              itemLabel: "note",
              titleKey: "label",
              wide: true,
              hint: "x and y are the note's top-left corner, in % of the screen.",
              blank: { label: "", x: 0, y: 0 },
              fields: [text("label", "Label", { wide: true }), { kind: "number", key: "x", label: "x (%)", step: 0.1 }, { kind: "number", key: "y", label: "y (%)", step: 0.1 }],
            },
          ],
        },
      ],
    },
    {
      id: "works",
      title: "Selected work",
      fields: [
        text("works.title", "Title"),
        link("works.cta", "Button"),
        area("works.intro", "Intro"),
        {
          kind: "list",
          key: "works.covers",
          label: "Covers",
          itemLabel: "cover",
          titleKey: "title",
          wide: true,
          hint: "Six fill the 3 x 2 grid, shown in the Work page's order. A cover with no project opens the Work page and goes last.",
          blank: { title: "", category: "UX/UI Design", image: { src: "", alt: "" }, project: null },
          fields: [
            text("title", "Title"),
            text("category", "Label"),
            text("project", "Project slug", { mono: true, nullable: true, hint: "The project it opens." }),
            picture("image", "Cover", { hint: "Used only when the project has no Work image: the home page shows the project's Work card picture." }),
          ],
        },
      ],
    },
    {
      id: "services",
      title: "What I do",
      fields: [
        text("services.homeTitle", "Home title"),
        text("services.title", "Section name"),
        area("services.intro", "Intro"),
        iconCards("services.items", "Services", "service"),
      ],
    },
    {
      id: "case-study",
      title: "Case study",
      fields: [
        text("caseStudy.eyebrow", "Eyebrow"),
        text("caseStudy.title", "Title"),
        text("caseStudy.category", "Category"),
        text("caseStudy.project", "Project slug", { mono: true, hint: "Opened by the button once detail pages are live." }),
        area("caseStudy.intro", "Intro"),
        area("caseStudy.body", "Text"),
        picture("caseStudy.image", "Picture", { nullable: true }),
      ],
    },
    {
      id: "process",
      title: "Process",
      fields: [
        text("process.title", "Title"),
        {
          kind: "group",
          key: "process.titleParts",
          label: "Title as shown",
          hint: "The outline part, then the italic part on a lime block.",
          fields: [text("outline", "Outline"), text("highlight", "Highlight")],
        },
        area("process.intro", "Intro"),
        iconCards("process.items", "Steps", "step"),
      ],
    },
    {
      id: "contact",
      title: "Contact card",
      fields: [
        {
          kind: "group",
          key: "contactCta.title",
          label: "Title",
          fields: [text("lead", "First line"), text("rest", "Second line")],
        },
        link("contactCta.resume", "Resume button"),
        area("contactCta.body", "Text"),
        {
          kind: "group",
          key: "contactCta.portrait",
          label: "Portrait",
          nullable: true,
          wide: true,
          fields: [{ kind: "image", key: "src", label: "Image", wide: true }, { kind: "number", key: "width", label: "Width (px)" }, { kind: "number", key: "height", label: "Height (px)" }],
        },
        {
          kind: "group",
          key: "contactCta.brief",
          label: "Project brief",
          wide: true,
          hint: "The four steps. The service options are the What I do titles.",
          fields: [
            { kind: "group", key: "services", label: "Step 1 · Services", wide: true, fields: [text("title", "Title"), text("hint", "Hint")] },
            {
              kind: "group",
              key: "timeline",
              label: "Step 2 · Timeline",
              wide: true,
              fields: [text("title", "Title"), text("hint", "Hint"), { kind: "strings", key: "options", label: "Options", itemLabel: "option", wide: true }],
            },
            {
              kind: "group",
              key: "message",
              label: "Step 3 · Your details",
              wide: true,
              fields: [
                text("title", "Title"),
                text("hint", "Hint"),
                { kind: "group", key: "name", label: "Name field", wide: true, fields: [text("label", "Label"), text("placeholder", "Placeholder")] },
                { kind: "group", key: "email", label: "Email field", wide: true, fields: [text("label", "Label"), text("placeholder", "Placeholder")] },
                text("messageLabel", "Message label"),
                text("placeholder", "Message placeholder"),
              ],
            },
            {
              kind: "group",
              key: "review",
              label: "Step 4 · Review",
              wide: true,
              fields: [
                text("title", "Title"),
                text("noMessage", "No message"),
                area("hint", "Hint"),
                {
                  kind: "group",
                  key: "labels",
                  label: "Labels",
                  wide: true,
                  fields: [text("name", "Name"), text("email", "Email"), text("services", "Services"), text("timeline", "Timeline"), text("message", "Message")],
                },
              ],
            },
            text("send", "Send button"),
            text("next", "Next button"),
            text("back", "Back button"),
            {
              kind: "group",
              key: "status",
              label: "Sending states",
              wide: true,
              hint: "Shown after Send. On an error the answers stay and the fallback link opens the visitor's email app.",
              fields: [
                text("sending", "Sending button"),
                text("fallback", "Fallback link"),
                text("successTitle", "Success title", { wide: true }),
                area("successBody", "Success text"),
                area("error", "Error text"),
              ],
            },
          ],
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------- about.json

const about: DocumentSpec = {
  key: "about",
  title: "About",
  description: "Hero, expertise, how I work, experience and tools",
  href: "/about",
  sections: [
    {
      id: "hero",
      title: "Hero",
      fields: [
        {
          kind: "group",
          key: "title",
          label: "Headline",
          wide: true,
          hint: "Reads: first part, highlight, last part.",
          fields: [text("design", "First part"), text("highlight", "Highlight"), text("build", "Last part")],
        },
        { kind: "group", key: "bio", label: "Bio", wide: true, fields: [area("design", "Designer"), area("build", "Builder")] },
      ],
    },
    {
      id: "expertise",
      title: "Expertise",
      description: "The Home services, with About's own text. Titles and icons come from Home.",
      fields: [
        text("services.title", "Title"),
        area("services.intro", "Intro"),
        { kind: "strings", key: "services.bodies", label: "Card text, in Home's order", itemLabel: "card", wide: true },
      ],
    },
    {
      id: "process",
      title: "How I work",
      description: "The Home steps, with About's own text. Titles and icons come from Home.",
      fields: [
        text("process.title", "Title"),
        area("process.intro", "Intro"),
        { kind: "strings", key: "process.bodies", label: "Step text, in Home's order", itemLabel: "step", wide: true },
      ],
    },
    {
      id: "experience",
      title: "Experience",
      fields: [
        text("experience.title", "Title"),
        area("experience.intro", "Intro"),
        { kind: "number", key: "experience.from", label: "Timeline from" },
        { kind: "number", key: "experience.to", label: "Timeline to" },
        {
          kind: "list",
          key: "experience.jobs",
          label: "Jobs",
          itemLabel: "job",
          titleKey: "company",
          wide: true,
          blank: { company: "", role: null, start: 2026, end: null, kind: "full-time" },
          fields: [
            text("company", "Company"),
            text("role", "Role", { nullable: true }),
            { kind: "number", key: "start", label: "Start year" },
            { kind: "number", key: "end", label: "End year", nullable: true, hint: "Not set: current." },
            { kind: "select", key: "kind", label: "Type", options: jobKinds },
          ],
        },
      ],
    },
    {
      id: "tools",
      title: "Tools",
      fields: [
        { kind: "group", key: "tools.title", label: "Title", fields: [text("solid", "Solid"), text("outline", "Outline")] },
        area("tools.intro", "Intro"),
        {
          kind: "list",
          key: "tools.groups",
          label: "Groups",
          itemLabel: "group",
          titleKey: "title",
          wide: true,
          blank: { title: "", icon: "Shapes", body: "", items: [] },
          fields: [
            text("title", "Title"),
            { kind: "icon", key: "icon", label: "Icon" },
            area("body", "Text"),
            { kind: "strings", key: "items", label: "Tools", itemLabel: "tool", wide: true },
          ],
        },
      ],
    },
  ],
};

/** A form's sending, success and error copy. */
const status = (key: string): Field => ({
  kind: "group",
  key,
  label: "Messages",
  wide: true,
  fields: [
    text("sending", "Sending"),
    text("successTitle", "Success title"),
    area("successBody", "Success text"),
    area("error", "Error"),
    text("fallback", "Email link"),
  ],
});

// ---------------------------------------------------------------- contact.json

const contact: DocumentSpec = {
  key: "contact",
  title: "Contact",
  description: "Intro, location, the three contact cards and the two forms",
  href: "/contact",
  sections: [
    {
      id: "intro",
      title: "Intro",
      fields: [{ kind: "strings", key: "intro", label: "Paragraphs", itemLabel: "paragraph", wide: true }],
    },
    {
      id: "location",
      title: "Location",
      fields: [
        text("location.title", "Title"),
        text("location.fly", "Map button"),
        area("location.description", "Text"),
        text("location.timeZone", "Time zone (IANA)", { mono: true, hint: "For the live local time, e.g. Asia/Manila." }),
        {
          kind: "list",
          key: "location.details",
          label: "Details",
          itemLabel: "detail",
          titleKey: "label",
          wide: true,
          blank: { label: "", value: "" },
          fields: [text("label", "Label"), text("value", "Value", { nullable: true, hint: "Not set: the live local time." })],
        },
      ],
    },
    {
      id: "cards",
      title: "Cards",
      description: "For clients opens the Start a project form and For employers the Request my resume form (their copy is in Forms). The email card links to the public email in Settings.",
      fields: [
        {
          kind: "group",
          key: "employers",
          label: "For employers",
          wide: true,
          fields: [
            text("title", "Title"),
            area("body", "Text"),
            { kind: "group", key: "cta", label: "Button", wide: true, fields: [text("label", "Label"), text("subject", "Email subject", { hint: "Of the resume form's email link, and shown as its suggested subject." })] },
          ],
        },
        {
          kind: "group",
          key: "clients",
          label: "For clients",
          wide: true,
          hint: "The button label is the main button in Settings. Its email subject is in Forms, Start a project.",
          fields: [text("title", "Title"), area("body", "Text")],
        },
        {
          kind: "group",
          key: "email",
          label: "Email me directly",
          wide: true,
          fields: [text("title", "Title"), text("ctaLabel", "Button"), area("body", "Text")],
        },
      ],
    },
    {
      id: "forms",
      title: "Forms",
      description: "The Start a project and Request my resume dialogs. Both save to Supabase and offer an email link if sending fails.",
      fields: [
        {
          kind: "group",
          key: "forms.project",
          label: "Start a project",
          wide: true,
          fields: [
            text("eyebrow", "Eyebrow"),
            text("title", "Title"),
            area("intro", "Intro"),
            { kind: "group", key: "modes", label: "Switch", wide: true, fields: [text("quick", "Quick message"), text("steps", "Step by step")] },
            { kind: "group", key: "name", label: "Name field", fields: [text("label", "Label"), text("placeholder", "Placeholder")] },
            { kind: "group", key: "email", label: "Email field", fields: [text("label", "Label"), text("placeholder", "Placeholder")] },
            {
              kind: "group",
              key: "type",
              label: "Project type",
              wide: true,
              fields: [text("label", "Label"), text("placeholder", "Placeholder"), text("error", "When none is chosen"), { kind: "strings", key: "options", label: "Options", itemLabel: "option", wide: true }],
            },
            { kind: "group", key: "message", label: "Message field", fields: [text("label", "Label"), text("placeholder", "Placeholder")] },
            text("note", "Note under the message"),
            text("send", "Send button"),
            text("subject", "Email subject", { hint: "For the email link offered when sending fails." }),
            status("status"),
          ],
        },
        {
          kind: "group",
          key: "forms.resume",
          label: "Request my resume",
          wide: true,
          hint: "The email subject is the one on the For employers button.",
          fields: [
            text("eyebrow", "Eyebrow"),
            text("title", "Title"),
            area("intro", "Intro"),
            { kind: "group", key: "name", label: "Name field", fields: [text("label", "Label"), text("placeholder", "Placeholder")] },
            { kind: "group", key: "company", label: "Company field", fields: [text("label", "Label"), text("placeholder", "Placeholder")] },
            { kind: "group", key: "email", label: "Email field", fields: [text("label", "Label"), text("placeholder", "Placeholder")] },
            text("send", "Send button"),
            text("preferEmail", "Email box title"),
            text("copy", "Copy button (screen readers)"),
            text("copied", "Copied message"),
            text("subjectNote", "Subject label"),
            status("status"),
          ],
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------- projects.json

/** One project's fields, by editor tab. */
export const projectSections: Section[] = [
  {
    id: "card",
    title: "Card",
    description: "What the Work page shows.",
    fields: [
      text("title", "Title"),
      text("slug", "Slug", { mono: true, hint: "The address: /work/<slug>. Lowercase letters, numbers and dashes." }),
      { kind: "select", key: "kind", label: "Kind", options: projectKinds },
      text("category", "Type label", { hint: "On the card, e.g. Collection." }),
      { kind: "multi", key: "services", label: "Services", options: projectServices, wide: true, hint: "Only work actually performed: shown as the tags on the Work cards." },
      area("summary", "Summary"),
      text("cta", "Card button"),
      picture("image", "Cover", { nullable: true, hint: "1074 x 801. Not set: shown as Image needed." }),
    ],
  },
  {
    id: "detail",
    title: "Detail page",
    description: "Shown once detail pages are live. Only confirmed facts.",
    fields: [
      text("eyebrow", "Eyebrow", { wide: true }),
      {
        kind: "list",
        key: "facts",
        label: "Facts",
        itemLabel: "fact",
        titleKey: "label",
        wide: true,
        blank: { label: "", value: "" },
        fields: [text("label", "Label"), text("value", "Value")],
      },
      {
        kind: "list",
        key: "glance",
        label: "At a glance",
        itemLabel: "row",
        titleKey: "label",
        optional: true,
        wide: true,
        blank: { label: "", value: "" },
        fields: [text("label", "Label"), area("value", "Value")],
      },
      {
        kind: "list",
        key: "sections",
        label: "Sections",
        itemLabel: "section",
        titleKey: "title",
        wide: true,
        blank: { title: "", body: "" },
        fields: [text("title", "Title", { wide: true }), area("body", "Text")],
      },
    ],
  },
  {
    id: "gallery",
    title: "Gallery",
    description: "Each item is its own picture, or a close-up of the cover (x, y and width in cover pixels, 1074 x 801).",
    fields: [
      {
        kind: "list",
        key: "gallery",
        label: "Items",
        itemLabel: "item",
        titleKey: "caption",
        optional: true,
        wide: true,
        blank: { caption: "", crop: [0, 0, 400] },
        fields: [
          text("caption", "Caption", { wide: true }),
          { kind: "tuple", key: "crop", label: "Cover close-up", parts: ["x", "y", "width"], optional: true, wide: true },
          {
            kind: "group",
            key: "image",
            label: "Own picture",
            optional: true,
            wide: true,
            fields: [
              { kind: "image", key: "src", label: "Image", wide: true },
              area("alt", "Alt text"),
              { kind: "number", key: "width", label: "Width (px)" },
              { kind: "number", key: "height", label: "Height (px)" },
            ],
          },
          { kind: "select", key: "fit", label: "Fit", options: ["cover", "contain"], optional: true },
          text("tag", "Tag", { optional: true }),
          text("href", "Link", { mono: true, optional: true, hint: "Opens this page instead of the viewer." }),
        ],
      },
    ],
  },
  {
    id: "seo",
    title: "Search",
    description: "The detail page's title and description for search and sharing. The title gets · RN Creative.",
    fields: [
      { kind: "group", key: "meta", label: "Search and sharing", wide: true, fields: [text("title", "Title", { wide: true }), area("description", "Description")] },
    ],
  },
];

export const projectFields: Field[] = projectSections.flatMap((section) => section.fields);

export const blankProject = (slug: string) => ({
  slug,
  kind: "collection",
  title: "New project",
  eyebrow: "Portfolio collection",
  category: "Collection",
  services: [],
  image: null,
  summary: "",
  cta: "View projects",
  meta: { title: "New project", description: "" },
  facts: [],
  sections: [{ title: "Overview", body: "" }],
});

const projects: DocumentSpec = {
  key: "projects",
  title: "Projects",
  description: "Case studies, collections and single pieces on the Work page",
  href: "/work",
  sections: [
    {
      id: "publishing",
      title: "Publishing",
      fields: [{ kind: "boolean", key: "showWorkDetails", label: "Detail pages", on: "Live", off: "Hidden" }],
    },
  ],
};

export const documents = { site, home, about, contact, projects } satisfies Record<DocumentKey, DocumentSpec>;

export const documentKeys = Object.keys(documents) as DocumentKey[];

export const iconOptions = contentIconNames;
