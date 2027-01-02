/*
 * The site's form styles, in two tones (2027-01-02):
 * - ink: the home project brief on its ink card (keep-light, so it stays ink in both themes). Lime marks the picked
 *   choices, the progress and the Send button, as a colour on ink.
 * - card: the Contact dialogs, built from the dashboard's parts so they follow the theme (white in Frost, paper in
 *   Graphite): grey inset fields, ink chips when picked, an ink progress fill, the raised white pill for Continue and
 *   the ink button for Send. No lime buttons.
 */

export type FormTone = "ink" | "card";

export type FormStyles = {
  root: string;
  focus: string;
  label: string;
  field: string;
  hint: string;
  muted: string;
  text: string;
  track: string;
  fill: string;
  choice: string;
  choiceOn: string;
  choiceOff: string;
  next: string;
  send: string;
  successIcon: string;
};

const ink: FormStyles = {
  root: "keep-light text-white",
  focus: "outline-none focus-visible:ring-3 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink",
  label: "text-caption text-white/60",
  field:
    "rounded-xl border border-white/25 bg-transparent text-small text-white placeholder:text-white/40 placeholder:italic outline-none transition-colors duration-600 ease-smooth hover:border-white/60 focus-visible:border-white focus-visible:ring-3 focus-visible:ring-white/30",
  hint: "text-white/65",
  muted: "text-white/60",
  text: "text-white",
  track: "bg-white/15",
  fill: "bg-brand-lime",
  choice:
    "border has-focus-visible:ring-3 has-focus-visible:ring-white has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-brand-ink",
  choiceOn: "border-brand-lime bg-brand-lime text-brand-ink",
  choiceOff: "border-white/25 text-white hover:border-white/60",
  next: "border border-white hover:bg-white/8 disabled:hover:bg-transparent",
  send: "smooth-sheen bg-primary px-6 text-primary-foreground",
  successIcon: "bg-brand-lime text-brand-ink",
};

const card: FormStyles = {
  root: "text-brand-ink",
  focus: "outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-white",
  label: "text-ui font-medium text-brand-ink",
  field:
    "rounded-xl bg-dash-inset text-small text-brand-ink placeholder:text-subtle-foreground outline-none transition-shadow duration-500 ease-smooth focus-visible:ring-3 focus-visible:ring-ring",
  hint: "text-muted-foreground",
  muted: "text-subtle-foreground",
  text: "text-brand-ink",
  track: "bg-dash-inset",
  fill: "bg-brand-ink",
  choice: "font-medium has-focus-visible:ring-3 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-white",
  choiceOn: "bg-brand-ink text-white",
  choiceOff: "bg-dash-inset text-muted-foreground hover:text-brand-ink",
  next: "smooth-btn bg-white font-medium shadow-dash-raised",
  send: "bg-brand-ink pr-5 pl-6 text-white shadow-dash-ink hover:bg-ink-raised",
  // An ink tile with a lime icon keeps the light ink in both themes.
  successIcon: "bg-brand-ink text-brand-lime",
};

export const formStyles: Record<FormTone, FormStyles> = { ink, card };
