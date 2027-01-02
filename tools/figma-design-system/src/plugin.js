// RN Creative dashboard design system: a Figma plugin that builds the library from the dashboard's code
// (src/components/dashboard, tokens in src/app/globals.css). Run it once in a new, blank Figma design file.
// Written 2027-01-02. build.mjs inlines the Lucide icons below and writes ../code.js, the file Figma runs.

const ICONS = /*ICONS*/ {};

// ---------------------------------------------------------------------------------------------------------------------
// Fonts. The site uses Google Sans (headings), Inter (body and UI) and Google Sans Code (mono). Figma's font list has
// Google Sans Flex, the same typeface, rather than plain Google Sans, so headings fall back to it.
// ---------------------------------------------------------------------------------------------------------------------

const FONT = { heading: null, body: null, mono: null, styles: {} };
const WEIGHT_NAMES = { 400: ["Regular"], 500: ["Medium"], 600: ["SemiBold", "Semi Bold"] };

async function pickFonts() {
  const all = await figma.listAvailableFontsAsync();
  const styles = {};
  for (const f of all) (styles[f.fontName.family] = styles[f.fontName.family] || []).push(f.fontName.style);
  const first = (families) => families.find((family) => styles[family]);
  FONT.heading = first(["Google Sans", "Google Sans Flex", "Inter"]);
  FONT.body = first(["Inter", "Roboto"]);
  FONT.mono = first(["Google Sans Code", "JetBrains Mono", "Roboto Mono", "Inter"]);
  FONT.styles = styles;
  if (!FONT.body) throw new Error("Inter is not available in this Figma file.");
}

function fontName(role, weight) {
  const family = FONT[role];
  const have = FONT.styles[family] || [];
  const style = (WEIGHT_NAMES[weight] || ["Regular"]).find((s) => have.includes(s)) || "Regular";
  return { family, style };
}

async function loadFonts() {
  const names = [{ family: "Inter", style: "Regular" }];
  for (const role of ["heading", "body", "mono"]) for (const w of [400, 500, 600]) names.push(fontName(role, w));
  const seen = new Set();
  for (const n of names) {
    const k = n.family + "/" + n.style;
    if (seen.has(k)) continue;
    seen.add(k);
    await figma.loadFontAsync(n);
  }
}

// ---------------------------------------------------------------------------------------------------------------------
// Variables. The Starter plan allows one mode per collection, so the two themes are two collections with the same
// variable names: "Color · Light (Frost)" (the components use it) and "Color · Dark (Graphite)". Each colour's code
// syntax is the CSS variable it comes from.
// ---------------------------------------------------------------------------------------------------------------------

const V = { prim: {}, light: {}, dark: {}, space: {}, radius: {}, lightName: {} };

const PRIMITIVES = {
  white: "#ffffff", "ink/950": "#151515", "ink/900": "#232323", "lime/400": "#cbf402", "red/500": "#e0533d",
  "frost/page": "#f3f3f3", "frost/frame": "#dcdce1", "frost/panel": "#ebecef", "frost/inset": "#e0e1e6", "frost/line": "#ececef",
  "frost/border": "#dadada", "frost/body": "#3b3b3b", "frost/caption": "#636363",
  "graphite/page": "#0f0f11", "graphite/frame": "#17181b", "graphite/panel": "#1c1d20", "graphite/card": "#232428",
  "graphite/inset": "#2a2b2f", "graphite/line": "#2f3034", "graphite/border": "#35363b", "graphite/text": "#f2f2f3",
  "graphite/body": "#c4c5ca", "graphite/caption": "#9a9ca2", "graphite/hover": "#d9dadd",
};

const FILL = ["FRAME_FILL", "SHAPE_FILL"];
// [name, light primitive, dark primitive, scopes, CSS variable, description]
const SEMANTIC = [
  ["surface/page", "frost/page", "graphite/page", FILL, "--background", "Page behind the app frame"],
  ["surface/frame", "frost/frame", "graphite/frame", FILL, "--dash-frame", "The app frame and the gaps between cards"],
  ["surface/panel", "frost/panel", "graphite/panel", FILL, "--dash-panel", "Sidebar and main panels"],
  ["surface/inset", "frost/inset", "graphite/inset", FILL, "--dash-inset", "Search, inputs, tracks, waiting cards"],
  ["surface/paper", "white", "graphite/card", FILL, "--paper", 'Cards and raised buttons (the code\'s "white")'],
  ["surface/ink", "ink/950", "graphite/text", [...FILL, "STROKE_COLOR"], "--brand-ink", "What acts: main buttons, selected chips, filled marks. Near-white in dark."],
  ["surface/ink-hover", "ink/900", "graphite/hover", FILL, "--ink-raised", "Hover of an ink button"],
  ["surface/ink-keep", "ink/950", "ink/950", FILL, "--brand-ink", "Stays ink in both themes (keep-light): ink tiles with a lime icon, the rail"],
  ["surface/lime", "lime/400", "lime/400", [...FILL, "STROKE_COLOR"], "--brand-lime", "One lime fill per area with ink text, or a colour on ink. Never text or a line on light."],
  ["text/primary", "ink/950", "graphite/text", ["TEXT_FILL", "STROKE_COLOR"], "--brand-ink", "Headings, labels, values, icons"],
  ["text/body", "frost/body", "graphite/body", ["TEXT_FILL", "STROKE_COLOR"], "--muted-foreground", "Body copy, nav items"],
  ["text/caption", "frost/caption", "graphite/caption", ["TEXT_FILL", "STROKE_COLOR", "SHAPE_FILL"], "--subtle-foreground", "Captions, mono labels, idle rings"],
  ["text/on-ink", "white", "graphite/card", ["TEXT_FILL", "STROKE_COLOR", "SHAPE_FILL"], "--paper", "Text and icons on an ink fill"],
  ["text/on-lime", "ink/950", "ink/950", ["TEXT_FILL", "STROKE_COLOR"], "--primary-foreground", "Text on lime: true ink in both themes"],
  ["line/divider", "frost/line", "graphite/line", ["STROKE_COLOR", "SHAPE_FILL"], "--dash-line", "Row separators on cards"],
  ["line/border", "frost/border", "graphite/border", ["STROKE_COLOR"], "--border", "Outline buttons, card links"],
  ["surface/ink-raised-keep", "ink/900", "ink/900", FILL, "--ink-raised", "Raised ink inside areas that stay ink in both themes (keep-light): the rail's current place"],
  ["text/on-ink-keep", "white", "white", ["TEXT_FILL", "STROKE_COLOR", "SHAPE_FILL"], "--paper", "Text and icons inside areas that stay ink in both themes: the rail, the chart tooltip"],
  ["status/bad", "red/500", "red/500", [...FILL, "STROKE_COLOR", "TEXT_FILL"], "--signal-red", "Failure and missing: a dot, a single bar, an alert icon or a form's error line, never a fill"],
];

const SPACING = [["spacing/0-5", 2, "0.5"], ["spacing/1", 4, "1"], ["spacing/1-5", 6, "1.5"], ["spacing/2", 8, "2"], ["spacing/2-5", 10, "2.5"],
  ["spacing/3", 12, "3"], ["spacing/4", 16, "4"], ["spacing/5", 20, "5"], ["spacing/6", 24, "6"], ["spacing/7", 28, "7"]];
const RADII = [["radius/sm", 6, "var(--radius-sm)"], ["radius/md", 10, "var(--radius-md)"], ["radius/tile", 12, "var(--radius-tile)"],
  ["radius/lg", 14, "var(--radius-lg)"], ["radius/xl", 16, "var(--radius-xl)"], ["radius/card", 20, "var(--radius-card)"],
  ["radius/frame", 28, "var(--radius-frame)"], ["radius/full", 9999, "calc(infinity * 1px)"]];

function rgb(hex) {
  const h = hex.replace("#", "");
  return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 };
}

// Everything the build creates outside the canvas, so a failed build can be undone and run again.
const CREATED = { collections: [], styles: [], pages: [] };

function collection(name, mode) {
  const c = figma.variables.createVariableCollection(name);
  CREATED.collections.push(c);
  c.renameMode(c.modes[0].modeId, mode);
  return { c, m: c.modes[0].modeId };
}

function buildVariables() {
  const p = collection("Primitives", "Value");
  for (const [name, hex] of Object.entries(PRIMITIVES)) {
    const v = figma.variables.createVariable(name, p.c, "COLOR");
    v.setValueForMode(p.m, rgb(hex));
    v.scopes = [];
    v.hiddenFromPublishing = true;
    v.setVariableCodeSyntax("WEB", hex);
    V.prim[name] = v;
  }
  for (const [label, theme, index] of [["Color · Light (Frost)", "light", 1], ["Color · Dark (Graphite)", "dark", 2]]) {
    const col = collection(label, theme === "light" ? "Light" : "Dark");
    for (const row of SEMANTIC) {
      const [name, , , scopes, css, description] = row;
      const v = figma.variables.createVariable(name, col.c, "COLOR");
      v.setValueForMode(col.m, { type: "VARIABLE_ALIAS", id: V.prim[row[index]].id });
      v.scopes = scopes;
      v.description = theme === "dark" ? description + " (dark theme: .dark)" : description;
      v.setVariableCodeSyntax("WEB", `var(${css})`);
      V[theme][name] = v;
      if (theme === "light") V.lightName[v.id] = name;
    }
  }
  const s = collection("Spacing", "Value");
  for (const [name, px, step] of SPACING) {
    const v = figma.variables.createVariable(name, s.c, "FLOAT");
    v.setValueForMode(s.m, px);
    v.scopes = ["GAP"];
    v.setVariableCodeSyntax("WEB", `calc(var(--spacing) * ${step})`);
    V.space[px] = v;
  }
  const r = collection("Radius", "Value");
  for (const [name, px, css] of RADII) {
    const v = figma.variables.createVariable(name, r.c, "FLOAT");
    v.setValueForMode(r.m, px);
    v.scopes = ["CORNER_RADIUS"];
    v.setVariableCodeSyntax("WEB", css);
    V.radius[name.replace("radius/", "")] = v;
  }
}

// ---------------------------------------------------------------------------------------------------------------------
// Styles: the type scale (globals.css @theme) and the five shadow-dash shadows, in light and dark.
// ---------------------------------------------------------------------------------------------------------------------

const TS = {};
// [key, name, font role, weight, size, line height %, letter spacing %, uppercase, CSS]
const TEXT_STYLES = [
  ["stat", "Dashboard/Stat", "heading", 400, 72, 100, -4, false, "text-stat font-heading"],
  ["title", "Dashboard/Page title", "heading", 500, 32, 115, -2, false, "text-dash-title font-heading"],
  ["cardTitle", "Dashboard/Card title", "heading", 600, 16, 150, 0, false, "font-heading text-body font-semibold"],
  ["body", "Body/Body", "body", 400, 16, 150, 0, false, "text-body"],
  ["small", "Body/Small", "body", 400, 14, 125, 0, false, "text-small"],
  ["ui", "UI/Medium", "body", 500, 13, 135, 0, false, "text-ui font-medium"],
  ["uiReg", "UI/Regular", "body", 400, 13, 135, 0, false, "text-ui"],
  ["micro", "UI/Micro", "body", 500, 11, 130, 6, false, "text-micro font-medium"],
  ["label", "Mono/Label", "mono", 400, 11, 130, 8, true, "font-mono text-micro tracking-[0.08em] uppercase (MonoLabel)"],
  ["path", "Mono/Micro", "mono", 400, 11, 130, 0, false, "font-mono text-micro (paths, IDs)"],
  ["key", "Mono/Key", "mono", 500, 11, 130, 0, false, "Kbd: font-mono text-micro font-medium tracking-normal"],
  ["badge", "Mono/Badge", "mono", 500, 11, 130, 6, false, "CountBadge: font-mono text-micro font-medium"],
  ["value", "Mono/Value", "mono", 400, 13, 135, 0, false, "Mono inputs: font-mono text-ui"],
  // Added 2027-01-03: the inbox and the Contact dialogs.
  ["uiBold", "UI/Semibold", "body", 600, 13, 135, 0, false, "text-ui font-semibold (unread names in the inbox)"],
  ["smallMedium", "Body/Small medium", "body", 500, 14, 125, 0, false, "text-small font-medium (form buttons, the chosen option)"],
  ["caption", "Body/Caption", "body", 400, 12, 140, 0, false, "text-caption (form errors and notes)"],
  ["siteTitle", "Site/Title", "heading", 500, 24, 125, 0, false, "font-heading text-title (the Sent state)"],
  ["panel", "Site/Panel title", "heading", 500, 30, 120, -1, false, "font-heading text-panel (dialog titles)"],
  ["display", "Docs/Display", "heading", 500, 56, 110, -3, false, "Documentation only"],
  ["docHeading", "Docs/Heading", "heading", 500, 24, 125, -1, false, "Documentation only"],
];

function buildTextStyles() {
  for (const [key, name, role, weight, size, lh, ls, upper, css] of TEXT_STYLES) {
    const s = figma.createTextStyle();
    CREATED.styles.push(s);
    s.name = name;
    s.fontName = fontName(role, weight);
    s.fontSize = size;
    s.lineHeight = { unit: "PERCENT", value: lh };
    s.letterSpacing = { unit: "PERCENT", value: ls };
    if (upper) s.textCase = "UPPER";
    s.description = css;
    TS[key] = s;
  }
}

const ES = { light: {}, dark: {}, darkById: {} };
const INK = "#151515";
function shadow(x, y, blur, spread, hex, a, inner) {
  const e = { type: inner ? "INNER_SHADOW" : "DROP_SHADOW", color: Object.assign(rgb(hex), { a }), offset: { x, y }, radius: blur, spread, visible: true, blendMode: "NORMAL" };
  if (!inner) e.showShadowBehindNode = false;
  return e;
}
// [key, CSS, light layers, dark layers]
const SHADOWS = [
  ["card", "shadow-dash-card", [shadow(0, 0, 0, 1, INK, 0.03), shadow(0, 1, 2, 0, INK, 0.04), shadow(0, 10, 28, -14, INK, 0.14)],
    [shadow(0, 0, 0, 1, "#ffffff", 0.04), shadow(0, 1, 2, 0, "#000000", 0.5), shadow(0, 10, 28, -14, "#000000", 0.7)]],
  ["raised", "shadow-dash-raised", [shadow(0, 0, 0, 1, INK, 0.04), shadow(0, 1, 2, 0, INK, 0.06), shadow(0, 6, 16, -8, INK, 0.2)],
    [shadow(0, 0, 0, 1, "#ffffff", 0.06), shadow(0, 1, 2, 0, "#000000", 0.5), shadow(0, 6, 16, -8, "#000000", 0.7)]],
  ["ink", "shadow-dash-ink", [shadow(0, 1, 2, 0, INK, 0.2), shadow(0, 8, 18, -8, INK, 0.6)],
    [shadow(0, 1, 2, 0, "#000000", 0.45), shadow(0, 8, 18, -8, "#000000", 0.8)]],
  ["frame", "shadow-dash-frame", [shadow(0, 0, 0, 1, INK, 0.04), shadow(0, 30, 80, -40, INK, 0.35)],
    [shadow(0, 0, 0, 1, "#ffffff", 0.05), shadow(0, 30, 80, -40, "#000000", 0.9)]],
  ["track", "shadow-dash-track", [shadow(0, 1, 2, 0, INK, 0.06, true)], [shadow(0, 1, 2, 0, "#000000", 0.45, true)]],
  // The command menu's dialog shadow. globals.css has no dark value for it, so dark repeats it.
  ["dialog", "shadow-soft-lg", [shadow(0, 0, 0, 1, INK, 0.05), shadow(0, 1, 2, 0, INK, 0.05), shadow(0, 12, 24, -12, INK, 0.12), shadow(0, 36, 64, -28, INK, 0.28)],
    [shadow(0, 0, 0, 1, INK, 0.05), shadow(0, 1, 2, 0, INK, 0.05), shadow(0, 12, 24, -12, INK, 0.12), shadow(0, 36, 64, -28, INK, 0.28)]],
];

function buildEffectStyles() {
  for (const [key, css, light, dark] of SHADOWS) {
    const title = key[0].toUpperCase() + key.slice(1);
    const l = figma.createEffectStyle();
    CREATED.styles.push(l);
    l.name = `Shadow/${title}`;
    l.effects = light;
    l.description = `${css} (light). Dark value: Shadow · Dark/${title}.`;
    const d = figma.createEffectStyle();
    CREATED.styles.push(d);
    d.name = `Shadow · Dark/${title}`;
    d.effects = dark;
    d.description = `${css} in the dark theme (.dark, --dash-shadow-${key}).`;
    ES.light[key] = l;
    ES.dark[key] = d;
    ES.darkById[l.id] = d.id;
  }
}

// ---------------------------------------------------------------------------------------------------------------------
// Node helpers. Every fill, stroke, gap, padding and radius is bound to a variable where one exists.
// ---------------------------------------------------------------------------------------------------------------------

function paint(name, opacity) {
  const v = V.light[name];
  if (!v) throw new Error("No colour variable " + name);
  const base = { type: "SOLID", color: { r: 0, g: 0, b: 0 }, opacity: opacity === undefined ? 1 : opacity };
  return figma.variables.setBoundVariableForPaint(base, "color", v);
}
function fill(node, name, opacity) {
  node.fills = [paint(name, opacity)];
  return node;
}
function stroke(node, name, weight, align, opacity) {
  node.strokes = [paint(name, opacity)];
  node.strokeWeight = weight || 1;
  node.strokeAlign = align || "INSIDE";
  return node;
}
function num(node, field, px) {
  const v = V.space[px];
  if (v) node.setBoundVariable(field, v);
  else node[field] = px;
}
function round(node, name) {
  const v = V.radius[name];
  for (const k of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) node.setBoundVariable(k, v);
  return node;
}
async function effect(node, key) {
  await node.setEffectStyleIdAsync(ES.light[key].id);
}

function layout(f, dir, o) {
  o = o || {};
  f.fills = [];
  if (dir) {
    f.layoutMode = dir;
    f.primaryAxisSizingMode = "AUTO";
    f.counterAxisSizingMode = "AUTO";
    if (o.gap !== undefined) num(f, "itemSpacing", o.gap);
    const pad = { paddingLeft: o.pl !== undefined ? o.pl : o.px, paddingRight: o.pr !== undefined ? o.pr : o.px, paddingTop: o.pt !== undefined ? o.pt : o.py, paddingBottom: o.pb !== undefined ? o.pb : o.py };
    for (const [k, v] of Object.entries(pad)) if (v !== undefined) num(f, k, v);
    if (o.align) f.counterAxisAlignItems = o.align;
    if (o.justify) f.primaryAxisAlignItems = o.justify;
    if (o.wrap) f.layoutWrap = "WRAP";
  }
  if (o.w || o.h) {
    f.resize(o.w || 100, o.h || 100);
    if (dir) {
      f.layoutSizingHorizontal = o.w ? "FIXED" : "HUG";
      f.layoutSizingVertical = o.h ? "FIXED" : "HUG";
    }
  }
  if (o.minW) f.minWidth = o.minW;
  return f;
}
function frame(name, dir, o) {
  const f = figma.createFrame();
  f.name = name;
  return layout(f, dir, o);
}
function component(name, dir, o) {
  const c = figma.createComponent();
  c.name = name;
  return layout(c, dir, o);
}
async function text(chars, style, color, name) {
  const t = figma.createText();
  await t.setTextStyleIdAsync(TS[style].id);
  t.characters = chars;
  t.fills = [paint(color)];
  t.name = name || "Label";
  return t;
}
// A text node that fills its auto-layout parent's width and wraps.
function fillWidth(t) {
  t.layoutSizingHorizontal = "FILL";
  t.textAutoResize = "HEIGHT";
  return t;
}
function add(parent, ...children) {
  for (const c of children) if (c) parent.appendChild(c);
  return parent;
}

// ---------------------------------------------------------------------------------------------------------------------
// Icons: the Lucide icons the dashboard imports, as 16px components (stroke 1.75 at 24px, as strokeWidth={1.75}).
// ---------------------------------------------------------------------------------------------------------------------

const IC = {};
const SHAPES = ["VECTOR", "ELLIPSE", "RECTANGLE", "LINE", "POLYGON", "STAR", "BOOLEAN_OPERATION"];

function tint(node, color, opacity) {
  const shapes = node.findAll((n) => SHAPES.includes(n.type) && Array.isArray(n.strokes) && n.strokes.length > 0);
  for (const s of shapes) s.strokes = [paint(color, opacity)];
  return node;
}

function buildIcons(page) {
  for (const [name, svgInner] of Object.entries(ICONS)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#151515" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${svgInner}</svg>`;
    const imported = figma.createNodeFromSvg(svg);
    const c = figma.createComponent();
    c.name = `Icon/${name}`;
    c.fills = [];
    c.resize(24, 24);
    for (const child of [...imported.children]) c.appendChild(child);
    imported.remove();
    for (const child of c.findAll(() => true)) if ("constraints" in child) child.constraints = { horizontal: "SCALE", vertical: "SCALE" };
    c.rescale(16 / 24);
    tint(c, "text/primary");
    c.description = `Lucide "${name}" (lucide-react), 16px, stroke 1.75. Swap it into any component's Icon property.`;
    page.appendChild(c);
    IC[name] = c;
  }
}
function icon(name, color, size) {
  const i = IC[name].createInstance();
  i.name = "Icon";
  if (size && size !== 16) i.resize(size, size);
  return tint(i, color || "text/primary");
}
const PREFERRED_ICONS = () => Object.values(IC).map((c) => ({ type: "COMPONENT", key: c.key }));

// ---------------------------------------------------------------------------------------------------------------------
// Component-set helpers.
// ---------------------------------------------------------------------------------------------------------------------

const SETS = {};

function combine(name, variants, page, cols, description) {
  const set = figma.combineAsVariants(variants, page);
  set.name = name;
  set.description = description;
  const gap = 24;
  const colW = Math.max(...variants.map((v) => v.width));
  const rowH = Math.max(...variants.map((v) => v.height));
  variants.forEach((v, i) => {
    v.x = gap + (i % cols) * (colW + gap);
    v.y = gap + Math.floor(i / cols) * (rowH + gap);
  });
  const rows = Math.ceil(variants.length / cols);
  set.resizeWithoutConstraints(gap + cols * (colW + gap), gap + rows * (rowH + gap));
  SETS[name] = set;
  return set;
}
function addTextProp(owner, name, value, nodeName) {
  const key = owner.addComponentProperty(name, "TEXT", value);
  const targets = owner.type === "COMPONENT_SET" ? owner.children : [owner];
  for (const v of targets) {
    const t = v.findOne((n) => n.type === "TEXT" && n.name === (nodeName || "Label"));
    if (t) t.componentPropertyReferences = { characters: key };
  }
  return key;
}
function addBoolProp(owner, name, value, nodeName) {
  const key = owner.addComponentProperty(name, "BOOLEAN", value);
  const targets = owner.type === "COMPONENT_SET" ? owner.children : [owner];
  for (const v of targets) {
    const n = v.findOne((x) => x.name === nodeName);
    if (n) n.componentPropertyReferences = Object.assign({}, n.componentPropertyReferences, { visible: key });
  }
  return key;
}
function addSwapProp(owner, name, iconName, nodeName) {
  const key = owner.addComponentProperty(name, "INSTANCE_SWAP", IC[iconName].id, { preferredValues: PREFERRED_ICONS() });
  const targets = owner.type === "COMPONENT_SET" ? owner.children : [owner];
  for (const v of targets) {
    const n = v.findOne((x) => x.type === "INSTANCE" && x.name === (nodeName || "Icon"));
    if (n) n.componentPropertyReferences = Object.assign({}, n.componentPropertyReferences, { mainComponent: key });
  }
  return key;
}
function variant(setName, spec) {
  const set = SETS[setName];
  const v = set.children.find((c) => c.name === spec);
  if (!v) throw new Error(`No variant "${spec}" in ${setName}`);
  return v;
}
// Set an instance's properties by their plain names ("Label", "Show icon"), whatever their generated keys. The owner is
// the component set (or lone component) the instance comes from, passed in because dynamic-page plugins can't read
// instance.mainComponent synchronously.
function props(owner, instance, values) {
  const defs = owner.componentPropertyDefinitions;
  const out = {};
  for (const [name, value] of Object.entries(values)) {
    const key = Object.keys(defs).find((k) => k === name || k.split("#")[0] === name);
    if (!key) throw new Error(`No property "${name}" on ${owner.name}`);
    out[key] = value;
  }
  instance.setProperties(out);
  return instance;
}
function inst(setName, spec, values) {
  const i = (spec ? variant(setName, spec) : SETS[setName]).createInstance();
  if (values) props(SETS[setName], i, values);
  return i;
}
// The icon inside an instance: the nested instance its Icon property swaps. Found by that reference, because Figma
// renames a swapped layer after its new component (Icon/folder).
function swapped(instance) {
  const n = instance.findOne((x) => x.type === "INSTANCE" && !!(x.componentPropertyReferences && x.componentPropertyReferences.mainComponent));
  if (!n) throw new Error(`No swappable icon in ${instance.name}`);
  return n;
}
function nested(instance, name) {
  const n = instance.findOne((x) => x.type === "INSTANCE" && x.name === name);
  if (!n) throw new Error(`No nested instance "${name}" in ${instance.name}`);
  return n;
}

// ---------------------------------------------------------------------------------------------------------------------
// Components, from src/components/dashboard/ui.tsx, editor/fields.tsx and sidebar.tsx.
// ---------------------------------------------------------------------------------------------------------------------

function dotShape(tone, size) {
  const d = figma.createEllipse();
  d.name = "Dot";
  d.resize(size, size);
  d.fills = [];
  if (tone === "Ok") { fill(d, "surface/lime"); stroke(d, "surface/ink", 1.5, "OUTSIDE"); }
  if (tone === "Bad") fill(d, "status/bad");
  if (tone === "Idle") stroke(d, "text/caption", 1.5, "INSIDE");
  if (tone === "Ink") fill(d, "surface/ink");
  return d;
}

async function buildButton(page) {
  // DashButton (ui.tsx): hover lightens ink to ink-raised, turns outline white and ghost white/70 with ink text;
  // white only lifts (smooth-chip). Disabled fades to 45%.
  const tones = {
    Ink: { fill: "surface/ink", text: "text/on-ink", shadow: "ink", hoverFill: "surface/ink-hover" },
    White: { fill: "surface/paper", text: "text/primary", shadow: "raised" },
    Outline: { stroke: "line/border", text: "text/primary", hoverFill: "surface/paper" },
    Ghost: { text: "text/body", hoverFill: "surface/paper", hoverOpacity: 0.7, hoverText: "text/primary" },
  };
  const variants = [];
  for (const size of ["Default", "Small"]) {
    for (const state of ["Default", "Hover", "Disabled"]) {
      for (const [tone, t] of Object.entries(tones)) {
        const small = size === "Small";
        const hover = state === "Hover";
        const c = component(`Tone=${tone}, Size=${size}, State=${state}`, "HORIZONTAL", { gap: small ? 6 : 8, px: small ? 12 : 16, align: "CENTER", h: small ? 32 : 36 });
        round(c, "full");
        const bg = hover && t.hoverFill ? t.hoverFill : t.fill;
        if (bg) fill(c, bg, hover && t.hoverOpacity ? t.hoverOpacity : 1);
        if (t.stroke) stroke(c, t.stroke, 1, "INSIDE");
        if (t.shadow) await effect(c, t.shadow);
        if (state === "Disabled") c.opacity = 0.45;
        const color = hover && t.hoverText ? t.hoverText : t.text;
        add(c, await text("Button", "ui", color), icon("arrow-right", color));
        page.appendChild(c);
        variants.push(c);
      }
    }
  }
  const set = combine("Button", variants, page, 4,
    "DashButton / DashLink (ui.tsx): a 36px pill. Ink acts (one per area), White is the raised secondary, Outline and Ghost are quiet. Small is CardLink, the 32px link at a card's top right.");
  addTextProp(set, "Label", "Button");
  addBoolProp(set, "Show icon", true, "Icon");
  addSwapProp(set, "Icon", "arrow-right");
}

async function buildStatusPill(page) {
  const variants = [];
  for (const tone of ["Ok", "Bad", "Idle", "Ink", "Attention"]) {
    const attention = tone === "Attention";
    const c = component(`Tone=${tone}`, "HORIZONTAL", { gap: 6, px: 10, align: "CENTER", h: 24 });
    round(c, "full");
    if (attention) fill(c, "surface/lime");
    else fill(c, "surface/inset", 0.7);
    if (!attention) c.appendChild(dotShape(tone, 6));
    c.appendChild(await text(attention ? "Waiting on you" : "Close-ups", "micro", attention ? "text/on-lime" : "text/body"));
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Status pill", variants, page, 5,
    'StatusPill (ui.tsx): a grey pill with a status dot. Attention is the one lime fill of an area ("Waiting on you"), with ink text.');
  addTextProp(set, "Label", "Close-ups");
}

function buildDot(page) {
  const variants = [];
  for (const tone of ["Ok", "Bad", "Idle", "Ink"]) {
    const c = component(`Tone=${tone}`, null, { w: 8, h: 8 });
    round(c, "full");
    c.fills = [];
    if (tone === "Ok") { fill(c, "surface/lime"); stroke(c, "surface/ink", 1.5, "OUTSIDE"); }
    if (tone === "Bad") fill(c, "status/bad");
    if (tone === "Idle") stroke(c, "text/caption", 1.5, "INSIDE");
    if (tone === "Ink") fill(c, "surface/ink");
    page.appendChild(c);
    variants.push(c);
  }
  combine("Dot", variants, page, 4, "Dot (ui.tsx): ok is lime with an ink ring (lime alone is invisible on light), bad is red, idle a hollow ring, ink is filled.");
}

async function buildCountBadge(page) {
  const styles = { Plain: { text: "text/caption" }, Lime: { fill: "surface/lime", text: "text/on-lime" }, Inset: { fill: "surface/inset", text: "text/caption" } };
  const variants = [];
  for (const [style, s] of Object.entries(styles)) {
    const c = component(`Style=${style}`, "HORIZONTAL", { px: 6, align: "CENTER", justify: "CENTER", h: 20, minW: 20 });
    round(c, "full");
    if (s.fill) fill(c, s.fill);
    c.appendChild(await text("8", "badge", s.text, "Count"));
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Count badge", variants, page, 3, "CountBadge (ui.tsx): a round mono count. Lime means it needs you (ink on lime); Inset sits beside card titles.");
  addTextProp(set, "Count", "8", "Count");
}

async function buildKbd(page) {
  const variants = [];
  for (const style of ["Default", "Ink"]) {
    const ink = style === "Ink";
    const c = component(`Style=${style}`, "HORIZONTAL", { px: 4, align: "CENTER", justify: "CENTER", h: 20, minW: 20 });
    round(c, "sm");
    if (ink) fill(c, "surface/ink-hover");
    else { fill(c, "surface/paper"); stroke(c, "surface/ink", 1, "INSIDE", 0.1); }
    c.appendChild(await text("Ctrl K", "key", ink ? "text/on-ink" : "text/body", "Key"));
    if (ink) c.findOne((n) => n.name === "Key").opacity = 0.7;
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Kbd", variants, page, 2, "Kbd / InkKbd (ui.tsx): a key hint. Ink sits inside ink buttons (Save changes · Ctrl S).");
  addTextProp(set, "Key", "Ctrl K", "Key");
}

async function buildInput(page) {
  const variants = [];
  for (const state of ["Default", "Focus"]) {
    for (const type of ["Text", "Select", "Textarea"]) {
      const area = type === "Textarea";
      const c = component(`Type=${type}, State=${state}`, "HORIZONTAL", { gap: 8, px: 12, py: area ? 8 : undefined, pr: type === "Select" ? 10 : 12, align: area ? "MIN" : "CENTER", w: 280, h: area ? 64 : 36 });
      round(c, "md");
      if (state === "Focus") { fill(c, "surface/paper"); stroke(c, "surface/ink", 2, "OUTSIDE"); }
      else fill(c, "surface/inset");
      const value = await text(area ? "Full-time roles and contract projects." : type === "Select" ? "case-study" : "Work experience", "uiReg", "text/primary", "Value");
      c.appendChild(value);
      fillWidth(value);
      if (type === "Select") c.appendChild(icon("chevron-down", "text/caption"));
      page.appendChild(c);
      variants.push(c);
    }
  }
  const set = combine("Input", variants, page, 3,
    "inputClass (editor/fields.tsx): a 36px inset field, 10px radius. Focus turns it white with a 2px ink ring. Textarea grows with its text; Select has a chevron.");
  addTextProp(set, "Value", "Work experience", "Value");
}

async function buildField(page) {
  const c = component("Field", "VERTICAL", { gap: 8, w: 280 });
  const label = await text("Title", "ui", "text/primary", "Label");
  const input = inst("Input", "Type=Text, State=Default");
  input.name = "Input";
  const hint = await text("Shown as the section title.", "micro", "text/caption", "Hint");
  add(c, label, input, hint);
  c.layoutSizingVertical = "HUG";
  input.layoutSizingHorizontal = "FILL";
  fillWidth(hint);
  input.isExposedInstance = true;
  page.appendChild(c);
  c.description = "FieldShell (editor/fields.tsx): a label, the control and an optional hint.";
  addTextProp(c, "Label", "Title", "Label");
  addBoolProp(c, "Show hint", true, "Hint");
  addTextProp(c, "Hint", "Shown as the section title.", "Hint");
  SETS.Field = c;
}

async function buildSwitch(page) {
  const variants = [];
  for (const state of ["Off", "On"]) {
    const on = state === "On";
    const c = component(`State=${state}`, "HORIZONTAL", { gap: 12, align: "CENTER", h: 36 });
    const track = frame("Track", null, { w: 40, h: 24 });
    round(track, "full");
    fill(track, on ? "surface/ink" : "surface/inset");
    const knob = figma.createEllipse();
    knob.name = "Knob";
    knob.resize(16, 16);
    knob.x = on ? 20 : 4;
    knob.y = 4;
    fill(knob, on ? "surface/lime" : "surface/paper");
    await effect(knob, "raised");
    track.appendChild(knob);
    add(c, track, await text(state, "uiReg", "text/primary"));
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Switch", variants, page, 2, "The boolean field (editor/fields.tsx): a 40 × 24 track. On is ink with a lime knob.");
  addTextProp(set, "Label", "On");
}

async function buildChip(page) {
  const variants = [];
  for (const state of ["Default", "Selected"]) {
    const sel = state === "Selected";
    const c = component(`State=${state}`, "HORIZONTAL", { px: 12, align: "CENTER", h: 32 });
    round(c, "full");
    fill(c, sel ? "surface/ink" : "surface/inset");
    c.appendChild(await text("UX/UI Design", "ui", sel ? "text/on-ink" : "text/body"));
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Option chip", variants, page, 2, "The choice and multi-choice fields (editor/fields.tsx): selected chips are ink.");
  addTextProp(set, "Label", "UX/UI Design");
}

async function buildTab(page) {
  const variants = [];
  for (const state of ["Active", "Inactive"]) {
    const active = state === "Active";
    const c = component(`State=${state}`, "HORIZONTAL", { gap: 4, pt: 4, pb: 10, align: "CENTER" });
    if (active) {
      c.strokes = [paint("surface/ink")];
      c.strokeAlign = "INSIDE";
      c.strokeTopWeight = 0;
      c.strokeLeftWeight = 0;
      c.strokeRightWeight = 0;
      c.strokeBottomWeight = 2;
    }
    const count = await text("9", "badge", "text/caption", "Count");
    add(c, await text("Experience", "ui", active ? "text/primary" : "text/caption"), count, dotShape("Ink", 6));
    const dirty = c.findOne((n) => n.name === "Dot");
    dirty.name = "Dirty";
    dirty.visible = false;
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Tab", variants, page, 2, "TabLinks (ui.tsx): underlined tabs with a mono count; a small ink dot marks unsaved changes.");
  addTextProp(set, "Label", "Experience");
  addBoolProp(set, "Show count", true, "Count");
  addTextProp(set, "Count", "9", "Count");
  addBoolProp(set, "Unsaved", false, "Dirty");
}

async function buildNavRow(page) {
  const variants = [];
  for (const state of ["Default", "Current"]) {
    const current = state === "Current";
    const c = component(`State=${state}`, "HORIZONTAL", { gap: 10, px: 10, align: "CENTER", w: 220, h: 36 });
    round(c, "md");
    if (current) { fill(c, "surface/paper"); await effect(c, "raised"); }
    const color = current ? "text/primary" : "text/body";
    const label = await text("Overview", "ui", color);
    const badge = inst("Count badge", "Style=Plain");
    badge.name = "Badge";
    add(c, icon("layout-grid", color), label, badge);
    fillWidth(label);
    label.textAutoResize = "HEIGHT";
    badge.isExposedInstance = true;
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Nav row", variants, page, 2, "NavRow (sidebar.tsx): a 36px place with an icon and a count. Current is white and raised.");
  addTextProp(set, "Label", "Overview");
  addSwapProp(set, "Icon", "layout-grid");
  addBoolProp(set, "Show count", true, "Badge");
}

async function buildSearch(page) {
  const c = component("Search field", "HORIZONTAL", { gap: 8, px: 10, align: "CENTER", w: 220, h: 36 });
  round(c, "md");
  fill(c, "surface/inset");
  const label = await text("Search", "uiReg", "text/caption");
  const key = inst("Kbd", "Style=Default");
  key.name = "Key";
  add(c, icon("search", "text/caption"), label, key);
  fillWidth(label);
  key.isExposedInstance = true;
  page.appendChild(c);
  c.description = "The sidebar search (sidebar.tsx): opens the command menu with Ctrl K (⌘K on a Mac).";
  addTextProp(c, "Label", "Search");
  SETS["Search field"] = c;
}

async function buildInkTile(page) {
  const c = component("Ink tile", "HORIZONTAL", { align: "CENTER", justify: "CENTER", w: 32, h: 32 });
  round(c, "md");
  fill(c, "surface/ink-keep");
  c.appendChild(icon("sparkles", "surface/lime"));
  page.appendChild(c);
  c.description = "InkTile (ui.tsx): an ink tile with a lime icon, the banner's mark. It stays ink in the dark theme.";
  addSwapProp(c, "Icon", "sparkles");
  SETS["Ink tile"] = c;
}

async function buildBanner(page) {
  const variants = [];
  for (const tone of ["Inset", "White"]) {
    const c = component(`Tone=${tone}`, "HORIZONTAL", { gap: 12, px: 12, py: 10, align: "CENTER", w: 640 });
    round(c, "xl");
    if (tone === "Inset") fill(c, "surface/panel");
    else { fill(c, "surface/paper"); await effect(c, "card"); }
    const tile = SETS["Ink tile"].createInstance();
    tile.name = "Tile";
    props(SETS["Ink tile"], tile, { Icon: IC["eye-off"].id });
    tint(tile, "surface/lime");
    const message = await text("The 9 project detail pages are hidden. The work cards open the Work page until you publish them.", "uiReg", "text/primary", "Message");
    const action = inst("Button", "Tone=White, Size=Default, State=Default", { Label: "Review and publish", "Show icon": false });
    action.name = "Action";
    add(c, tile, message, action);
    fillWidth(message);
    tile.isExposedInstance = true;
    action.isExposedInstance = true;
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Banner", variants, page, 1, "Banner (ui.tsx): a sentence with an action, on an inset strip (or a white card).");
  addTextProp(set, "Message", "The 9 project detail pages are hidden. The work cards open the Work page until you publish them.", "Message");
  addBoolProp(set, "Show action", true, "Action");
}

async function buildCard(page) {
  const c = component("Card", "VERTICAL", { gap: 16, px: 24, py: 24, w: 420 });
  round(c, "card");
  fill(c, "surface/paper");
  await effect(c, "card");

  const header = frame("Header", "HORIZONTAL", { justify: "SPACE_BETWEEN", align: "CENTER" });
  const left = frame("Title group", "HORIZONTAL", { gap: 8, align: "CENTER" });
  const badge = inst("Count badge", "Style=Inset", { Count: "9" });
  badge.name = "Badge";
  add(left, await text("Projects", "cardTitle", "text/primary", "Title"), badge);
  const action = inst("Button", "Tone=Outline, Size=Small, State=Default", { Label: "All 9" });
  action.name = "Action";
  add(header, left, action);

  const body = frame("Rows", "VERTICAL");
  const rows = [["Mobile applications", "collection → collection", "Ok", "Ready"], ["Scanner applications", "case-study → handheld app", "Idle", "Close-ups"], ["Web applications", "web-based-systems → ux/ui design", "Idle", "Close-ups"]];
  for (const [name, path, tone, status] of rows) {
    const row = frame("Row", "HORIZONTAL", { py: 10, gap: 12, align: "CENTER", justify: "SPACE_BETWEEN" });
    row.strokes = [paint("line/divider")];
    row.strokeAlign = "INSIDE";
    row.strokeTopWeight = 1;
    row.strokeBottomWeight = 0;
    row.strokeLeftWeight = 0;
    row.strokeRightWeight = 0;
    const names = frame("Name", "VERTICAL", { gap: 2 });
    add(names, await text(name, "ui", "text/primary", "Project"), await text(path, "path", "text/caption", "Path"));
    add(row, names, inst("Status pill", `Tone=${tone}`, { Label: status }));
    body.appendChild(row);
    row.layoutSizingHorizontal = "FILL";
  }
  add(c, header, body);
  header.layoutSizingHorizontal = "FILL";
  body.layoutSizingHorizontal = "FILL";
  badge.isExposedInstance = true;
  action.isExposedInstance = true;
  page.appendChild(c);
  c.description = "Card + CardHeader (ui.tsx): a white 20px-radius card with a title, a count and a card link, over rows split by hairlines.";
  addTextProp(c, "Title", "Projects", "Title");
  addBoolProp(c, "Show count", true, "Badge");
  addBoolProp(c, "Show action", true, "Action");
  SETS.Card = c;
}

async function buildPageHeader(page) {
  const c = component("Page header", "HORIZONTAL", { gap: 24, align: "MAX", justify: "SPACE_BETWEEN", w: 800 });
  const left = frame("Heading", "VERTICAL", { gap: 8 });
  add(left,
    await text("RN Creative / Overview", "label", "text/caption", "Breadcrumb"),
    await text("Overview", "title", "text/primary", "Title"),
    await text("Saturday 2 January · 15:37", "uiReg", "text/caption", "Meta"));
  const actions = frame("Actions", "HORIZONTAL", { gap: 8, align: "CENTER" });
  const view = inst("Button", "Tone=White, Size=Default, State=Default", { Label: "View site", Icon: IC["arrow-up-right"].id });
  view.name = "Secondary";
  tint(view, "text/primary");
  const main = inst("Button", "Tone=Ink, Size=Default, State=Default", { Label: "Manage projects" });
  main.name = "Primary";
  add(actions, view, main);
  add(c, left, actions);
  view.isExposedInstance = true;
  main.isExposedInstance = true;
  page.appendChild(c);
  c.description = "PageHeader (ui.tsx): a mono breadcrumb, the page title, one line of facts, and the actions on the right.";
  addTextProp(c, "Breadcrumb", "RN Creative / Overview", "Breadcrumb");
  addTextProp(c, "Title", "Overview", "Title");
  addTextProp(c, "Meta", "Saturday 2 January · 15:37", "Meta");
  SETS["Page header"] = c;
}

// ---------------------------------------------------------------------------------------------------------------------
// More components: the rest of the dashboard's parts, from the same files.
// ---------------------------------------------------------------------------------------------------------------------

async function buildMonoLabel(page) {
  const c = component("Mono label", "HORIZONTAL", {});
  c.appendChild(await text("RN Creative / Pages", "label", "text/caption"));
  page.appendChild(c);
  c.description = "MonoLabel (ui.tsx): the system's voice for breadcrumbs, table heads and small facts. Mono, 11px, 0.08em, uppercase.";
  addTextProp(c, "Label", "RN Creative / Pages");
  SETS["Mono label"] = c;
}

async function buildIconButton(page) {
  const variants = [];
  for (const state of ["Default", "Hover", "Disabled"]) {
    const c = component(`State=${state}`, "HORIZONTAL", { align: "CENTER", justify: "CENTER", w: 32, h: 32 });
    round(c, "md");
    if (state === "Hover") fill(c, "surface/panel");
    if (state === "Disabled") c.opacity = 0.3;
    c.appendChild(icon("trash-2", state === "Hover" ? "text/primary" : "text/caption"));
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Icon button", variants, page, 3,
    "iconButton (editor/fields.tsx): a 32px square for move and remove. Hover shows the panel grey and ink; disabled fades to 30%. Give it an aria-label in code.");
  addSwapProp(set, "Icon", "trash-2");
}

async function buildAddButton(page) {
  const variants = [];
  for (const state of ["Default", "Hover"]) {
    const hover = state === "Hover";
    const c = component(`State=${state}`, "HORIZONTAL", { gap: 6, px: 8, align: "CENTER", h: 32 });
    round(c, "full");
    if (hover) fill(c, "surface/panel");
    const color = hover ? "text/primary" : "text/body";
    add(c, icon("plus", color, 14), await text("Add item", "ui", color));
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Add button", variants, page, 2, "The list's add link (editor/fields.tsx): a quiet 32px pill under a list that adds an entry.");
  addTextProp(set, "Label", "Add item");
}

async function buildThemeToggle(page) {
  const variants = [];
  for (const theme of ["Light", "Dark"]) {
    const c = component(`Theme=${theme}`, "HORIZONTAL", { align: "CENTER", justify: "CENTER", w: 40, h: 40 });
    round(c, "full");
    fill(c, "surface/paper");
    await effect(c, "raised");
    c.appendChild(icon(theme === "Light" ? "moon" : "sun", "text/primary", 18));
    page.appendChild(c);
    variants.push(c);
  }
  combine("Theme toggle", variants, page, 2,
    'ThemeToggle (layout/theme-toggle.tsx): a 40px round switch (role="switch", aria-label "Dark mode"). A moon in light, a sun in dark; the icon turns 45° on hover. 36px in the phone bar.');
}

async function buildPlaceholderField(page) {
  const variants = [];
  for (const state of ["Default", "Hover"]) {
    const hover = state === "Hover";
    const c = component(`State=${state}`, "HORIZONTAL", { gap: 8, px: 12, align: "CENTER", w: 280, h: 36 });
    round(c, "md");
    stroke(c, hover ? "surface/ink" : "line/border", 1, "INSIDE");
    c.dashPattern = [4, 3];
    const color = hover ? "text/primary" : "text/caption";
    add(c, icon("plus", color, 14), await text("Add a subtitle", "uiReg", color));
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Placeholder field", variants, page, 2, "Placeholder (editor/fields.tsx): an empty optional field waits as a dashed button; pressing it adds the value.");
  addTextProp(set, "Label", "Add a subtitle");
}

async function buildImageField(page) {
  const c = component("Image field", "HORIZONTAL", { gap: 12, align: "CENTER", w: 440 });
  const thumb = frame("Thumbnail", "HORIZONTAL", { align: "CENTER", justify: "CENTER", w: 80, h: 56 });
  round(thumb, "md");
  fill(thumb, "surface/inset");
  thumb.appendChild(icon("image", "text/caption"));
  const col = frame("Path", "VERTICAL", { gap: 4 });
  const input = frame("Input", "HORIZONTAL", { px: 12, align: "CENTER", h: 36 });
  round(input, "md");
  fill(input, "surface/inset");
  const value = await text("/images/work/mobile-applications.jpg", "path", "text/primary", "Value");
  input.appendChild(value);
  const hint = await text("Pick from public/images or paste a path.", "micro", "text/body", "Hint");
  add(col, input, hint);
  add(c, thumb, col);
  col.layoutSizingHorizontal = "FILL";
  input.layoutSizingHorizontal = "FILL";
  fillWidth(value);
  fillWidth(hint);
  page.appendChild(c);
  c.description = "ImageInput (editor/fields.tsx): a thumbnail that opens the image picker, and the path in mono.";
  addTextProp(c, "Value", "/images/work/mobile-applications.jpg", "Value");
  SETS["Image field"] = c;
}

async function buildListItemInput(page) {
  const c = component("List item input", "HORIZONTAL", { gap: 6, align: "MIN", w: 480 });
  const number = frame("Number", "HORIZONTAL", { pt: 10, justify: "MAX", w: 24 });
  number.appendChild(await text("01", "label", "text/caption", "Index"));
  const input = inst("Input", "Type=Text, State=Default", { Value: "Designing digital experiences" });
  input.name = "Input";
  const up = inst("Icon button", "State=Default", { Icon: IC["arrow-up"].id });
  up.name = "Move up";
  const down = inst("Icon button", "State=Default", { Icon: IC["arrow-down"].id });
  down.name = "Move down";
  const remove = inst("Icon button", "State=Default");
  remove.name = "Remove";
  for (const b of [up, down]) tint(b, "text/caption");
  add(c, number, input, up, down, remove);
  input.layoutSizingHorizontal = "FILL";
  input.isExposedInstance = true;
  page.appendChild(c);
  c.description = "StringsInput (editor/fields.tsx): one entry in a list of strings, numbered, with move and remove buttons.";
  addTextProp(c, "Index", "01", "Index");
  SETS["List item input"] = c;
}

async function buildRail(page) {
  const variants = [];
  for (const state of ["Default", "Current"]) {
    const current = state === "Current";
    const c = component(`State=${state}`, null, { w: 36, h: 36 });
    round(c, "md");
    c.clipsContent = false;
    if (current) { fill(c, "surface/ink-raised-keep"); await effect(c, "ink"); }
    const ic = icon("layout-grid", "text/on-ink-keep");
    if (!current) tint(ic, "text/on-ink-keep", 0.55);
    c.appendChild(ic);
    ic.x = 10;
    ic.y = 10;
    if (current) {
      const bar = figma.createRectangle();
      bar.name = "Indicator";
      bar.resize(3, 20);
      round(bar, "full");
      fill(bar, "surface/lime");
      c.appendChild(bar);
      bar.x = -4;
      bar.y = 8;
    }
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Rail item", variants, page, 2, "A place in the rail (rail.tsx): a 36px tile on ink. Current is raised with a lime bar; the others are white at 55%.");
  addSwapProp(set, "Icon", "layout-grid");

  const rail = component("Rail", "VERTICAL", { gap: 4, py: 8, align: "CENTER", w: 48 });
  round(rail, "frame");
  fill(rail, "surface/ink-keep");
  await effect(rail, "ink");
  const places = [["layout-grid", true], ["folder-kanban"], null, ["house"], ["user-round"], ["mail"], null, ["settings-2"]];
  for (const place of places) {
    if (!place) {
      const line = figma.createRectangle();
      line.name = "Divider";
      line.resize(24, 1);
      fill(line, "surface/ink-raised-keep");
      rail.appendChild(line);
      continue;
    }
    const item = inst("Rail item", `State=${place[1] ? "Current" : "Default"}`, { Icon: IC[place[0]].id });
    tint(item, "text/on-ink-keep", place[1] ? 1 : 0.55);
    rail.appendChild(item);
  }
  page.appendChild(rail);
  rail.description = "Rail (rail.tsx): the ink column of places at the far left on desktop. It stays ink in both themes (keep-light).";
  SETS.Rail = rail;
}

async function buildCommandMenu(page) {
  const variants = [];
  for (const state of ["Default", "Active"]) {
    const active = state === "Active";
    const c = component(`State=${state}`, "HORIZONTAL", { gap: 12, px: 12, py: 8, align: "CENTER", w: 544 });
    round(c, "md");
    if (active) fill(c, "surface/panel");
    const col = frame("Text", "VERTICAL", { gap: 2 });
    const label = await text("Home · Hero", "ui", "text/primary", "Label");
    const hint = await text("home.hero.title", "path", "text/caption", "Hint");
    add(col, label, hint);
    const ret = icon("corner-down-left", "text/caption", 14);
    ret.name = "Return";
    ret.visible = active;
    add(c, icon("file-text", "text/body"), col, ret);
    col.layoutSizingHorizontal = "FILL";
    fillWidth(label);
    fillWidth(hint);
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Command item", variants, page, 1, "A result in the command menu (command-menu.tsx): the label, its path in mono, and ↵ on the active row.");
  addTextProp(set, "Label", "Home · Hero");
  addTextProp(set, "Hint", "home.hero.title", "Hint");
  addSwapProp(set, "Icon", "file-text");

  const m = component("Command menu", "VERTICAL", { w: 576 });
  round(m, "card");
  fill(m, "surface/paper");
  await effect(m, "dialog");
  const search = frame("Search", "HORIZONTAL", { gap: 12, px: 16, align: "CENTER", h: 48 });
  search.strokes = [paint("line/divider")];
  search.strokeAlign = "INSIDE";
  search.strokeTopWeight = 0;
  search.strokeLeftWeight = 0;
  search.strokeRightWeight = 0;
  search.strokeBottomWeight = 1;
  const query = await text("Search pages, projects and fields", "body", "text/caption", "Query");
  const esc = inst("Kbd", "Style=Default", { Key: "Esc" });
  esc.name = "Esc";
  add(search, icon("search", "text/caption"), query, esc);
  m.appendChild(search);
  search.layoutSizingHorizontal = "FILL";
  fillWidth(query);
  const list = frame("Results", "VERTICAL", { px: 8, py: 8 });
  const rows = [["Home · Hero", "home.hero.title", "file-text"], ["Projects · Mobile applications", "projects/mobile-applications", "folder"],
    ["About · Experience", "about.experience", "user-round"], ["Settings", "settings", "settings-2"]];
  rows.forEach(([label, hint, ic], i) => {
    const it = inst("Command item", `State=${i === 0 ? "Active" : "Default"}`, { Label: label, Hint: hint, Icon: IC[ic].id });
    tint(swapped(it), "text/body");
    list.appendChild(it);
    it.layoutSizingHorizontal = "FILL";
  });
  m.appendChild(list);
  list.layoutSizingHorizontal = "FILL";
  page.appendChild(m);
  m.description = "CommandMenu (command-menu.tsx): Ctrl K / ⌘K opens it over a light scrim. Type to filter, arrows to move, Enter to go, Esc to close.";
  addTextProp(m, "Query", "Search pages, projects and fields", "Query");
  SETS["Command menu"] = m;
}

async function buildMarkStrip(page) {
  const variants = [];
  for (const tone of ["Filled", "Empty", "Missing"]) {
    const c = component(`Tone=${tone}`, null, { w: 3, h: 20 });
    const bar = figma.createRectangle();
    bar.name = "Bar";
    bar.resize(3, 20);
    bar.cornerRadius = 1; // fixed pixel geometry, as rounded-[1px] in code
    if (tone === "Filled") fill(bar, "surface/ink");
    if (tone === "Empty") fill(bar, "text/caption", 0.35);
    if (tone === "Missing") fill(bar, "status/bad");
    c.appendChild(bar);
    page.appendChild(c);
    variants.push(c);
  }
  combine("Mark", variants, page, 3, "One field in a MarkStrip (ui.tsx): ink when filled, a faint dashed bar when empty (shown here as a faint bar), red when required and missing.");
  const strip = component("Mark strip", "HORIZONTAL", { gap: 2, h: 20 });
  for (const tone of ["Filled", "Filled", "Filled", "Filled", "Filled", "Filled", "Filled", "Empty", "Empty", "Empty", "Missing"]) strip.appendChild(inst("Mark", `Tone=${tone}`));
  page.appendChild(strip);
  strip.description = "MarkStrip (ui.tsx): one 3px bar per field, so a row shows how complete a project is at a glance. Swap each bar's Tone.";
  SETS["Mark strip"] = strip;
}

async function buildFillChart(page) {
  const variants = [];
  for (const tone of ["Filled", "Empty"]) {
    const c = component(`Tone=${tone}`, null, { w: 10, h: 10 });
    const d = figma.createEllipse();
    d.name = "Dot";
    d.resize(10, 10);
    d.fills = [];
    if (tone === "Filled") fill(d, "surface/ink");
    else stroke(d, "text/caption", 1.5, "INSIDE");
    c.appendChild(d);
    page.appendChild(c);
    variants.push(c);
  }
  combine("Chart dot", variants, page, 2, "One field (or a group of fields) in the overview's fill chart (overview.tsx): ink when filled, a ring when empty.");

  const tip = component("Chart tooltip", "VERTICAL", { align: "MIN" });
  const pill = frame("Pill", "HORIZONTAL", { gap: 6, px: 8, py: 4, align: "CENTER" });
  round(pill, "full");
  fill(pill, "surface/ink-keep");
  await effect(pill, "ink");
  const lime = figma.createEllipse();
  lime.name = "Dot";
  lime.resize(6, 6);
  fill(lime, "surface/lime");
  add(pill, lime, await text("Hero · 4 of 6 fields", "path", "text/on-ink-keep", "Label"));
  const stem = frame("Stem", "HORIZONTAL", { pl: 6 });
  const line = figma.createRectangle();
  line.name = "Line";
  line.resize(1, 12);
  fill(line, "surface/ink-keep");
  stem.appendChild(line);
  add(tip, pill, stem);
  page.appendChild(tip);
  tip.description = "The fill chart's tooltip (overview.tsx): an ink pill with a lime dot on hover or focus. It stays ink in both themes.";
  addTextProp(tip, "Label", "Hero · 4 of 6 fields", "Label");
  SETS["Chart tooltip"] = tip;
}

async function buildStat(page) {
  const c = component("Stat", "VERTICAL", { gap: 12, w: 256 });
  const value = await text("415", "stat", "text/primary", "Value");
  const total = frame("Total", "HORIZONTAL", { gap: 8, align: "CENTER" });
  const pill = inst("Status pill", "Tone=Attention", { Label: "68% filled" });
  pill.name = "Pill";
  add(total, pill, await text("of 612 fields", "uiReg", "text/caption", "Total"));
  const note = await text("Fields across the five content files. 197 are empty or waiting for a value.", "uiReg", "text/body", "Note");
  const facts = frame("Facts", "VERTICAL");
  facts.strokes = [paint("line/border")];
  facts.strokeAlign = "INSIDE";
  facts.strokeTopWeight = 0;
  facts.strokeLeftWeight = 0;
  facts.strokeRightWeight = 0;
  facts.strokeBottomWeight = 1;
  facts.dashPattern = [3, 3];
  for (const [label, val] of [["Pages", "5"], ["Projects", "9"], ["Images", "36"]]) {
    const row = frame(label, "HORIZONTAL", { py: 10, align: "CENTER", justify: "SPACE_BETWEEN" });
    row.strokes = [paint("line/border")];
    row.strokeAlign = "INSIDE";
    row.strokeTopWeight = 1;
    row.strokeLeftWeight = 0;
    row.strokeRightWeight = 0;
    row.strokeBottomWeight = 0;
    row.dashPattern = [3, 3];
    add(row, await text(label, "uiReg", "text/body", "Label"), await text(val, "value", "text/primary", "Value"));
    facts.appendChild(row);
    row.layoutSizingHorizontal = "FILL";
  }
  add(c, value, total, note, facts);
  fillWidth(note);
  facts.layoutSizingHorizontal = "FILL";
  pill.isExposedInstance = true;
  page.appendChild(c);
  c.description = "The overview's headline number (overview.tsx): the stat, a lime pill with the share, a sentence, and facts on dashed rules.";
  addTextProp(c, "Value", "415", "Value");
  addTextProp(c, "Total", "of 612 fields", "Total");
  addTextProp(c, "Note", "Fields across the five content files. 197 are empty or waiting for a value.", "Note");
  SETS.Stat = c;
}

async function cell(name, width, child) {
  const f = frame(name, "HORIZONTAL", { gap: 12, align: "CENTER", w: width });
  f.layoutSizingVertical = "HUG";
  if (child) f.appendChild(child);
  return f;
}

async function buildTable(page) {
  const head = component("Table header", "HORIZONTAL", { gap: 16, pb: 8, w: 640 });
  const first = frame("Project", "HORIZONTAL", {});
  first.appendChild(await text("Project", "label", "text/caption", "Label"));
  add(head, first, await cell("Fields", 160, await text("Fields", "label", "text/caption", "Label")), await cell("Status", 120, await text("Status", "label", "text/caption", "Label")));
  first.layoutSizingHorizontal = "FILL";
  page.appendChild(head);
  head.description = "The table head (overview.tsx, projects-board.tsx): mono labels over the columns.";
  SETS["Table header"] = head;

  const row = component("Table row", "HORIZONTAL", { gap: 16, py: 12, align: "CENTER", w: 640 });
  row.strokes = [paint("line/divider")];
  row.strokeAlign = "INSIDE";
  row.strokeTopWeight = 1;
  row.strokeLeftWeight = 0;
  row.strokeRightWeight = 0;
  row.strokeBottomWeight = 0;
  const main = frame("Project", "HORIZONTAL", { gap: 12, align: "CENTER" });
  const names = frame("Name", "VERTICAL", { gap: 2 });
  add(names, await text("Mobile applications", "ui", "text/primary", "Name"), await text("mobile-applications", "path", "text/caption", "Slug"));
  add(main, icon("folder", "text/body"), names);
  const marks = inst("Mark strip");
  marks.name = "Marks";
  const status = inst("Status pill", "Tone=Ok", { Label: "Ready" });
  status.name = "Status";
  add(row, main, await cell("Fields", 160, marks), await cell("Status", 120, status));
  main.layoutSizingHorizontal = "FILL";
  status.isExposedInstance = true;
  page.appendChild(row);
  row.description = "A project row (projects-board.tsx, overview.tsx): folder, name and slug, its mark strip, and a status pill. Rows split by hairlines.";
  addTextProp(row, "Name", "Mobile applications", "Name");
  addTextProp(row, "Slug", "mobile-applications", "Slug");
  SETS["Table row"] = row;
}

async function buildList(page) {
  const row = component("List row", "HORIZONTAL", { gap: 8, px: 12, py: 8, align: "CENTER", w: 560 });
  const main = frame("Item", "HORIZONTAL", { gap: 12, align: "CENTER" });
  const words = frame("Text", "VERTICAL", { gap: 2 });
  const title = await text("Senior Product Designer", "ui", "text/primary", "Title");
  const detail = await text("Acme Studio · 2022 – 2025", "path", "text/caption", "Detail");
  add(words, title, detail);
  add(main, await text("01", "label", "text/caption", "Index"), words);
  const up = inst("Icon button", "State=Default", { Icon: IC["arrow-up"].id });
  up.name = "Move up";
  const down = inst("Icon button", "State=Default", { Icon: IC["arrow-down"].id });
  down.name = "Move down";
  const remove = inst("Icon button", "State=Default");
  remove.name = "Remove";
  for (const b of [up, down]) tint(b, "text/caption");
  add(row, main, up, down, remove);
  main.layoutSizingHorizontal = "FILL";
  words.layoutSizingHorizontal = "FILL";
  fillWidth(title);
  fillWidth(detail);
  page.appendChild(row);
  row.description = "One entry of a list field (ListControl, editor/fields.tsx): its number and headline, with move and remove buttons.";
  addTextProp(row, "Index", "01", "Index");
  addTextProp(row, "Title", "Senior Product Designer", "Title");
  addTextProp(row, "Detail", "Acme Studio · 2022 – 2025", "Detail");
  SETS["List row"] = row;

  const list = component("List", "VERTICAL", { w: 560 });
  round(list, "xl");
  stroke(list, "line/divider", 1, "INSIDE");
  const entries = [["01", "Senior Product Designer", "Acme Studio · 2022 – 2025"], ["02", "Product Designer", "Northwind · 2019 – 2022"], ["03", "UI Designer", "Freelance · 2016 – 2019"]];
  entries.forEach(([i, t, d], n) => {
    if (n > 0) {
      const line = figma.createRectangle();
      line.name = "Divider";
      line.resize(100, 1);
      fill(line, "line/divider");
      list.appendChild(line);
      line.layoutSizingHorizontal = "FILL";
    }
    const r = inst("List row", null, { Index: i, Title: t, Detail: d });
    list.appendChild(r);
    r.layoutSizingHorizontal = "FILL";
  });
  page.appendChild(list);
  list.description = "ListControl (editor/fields.tsx): a list field's entries in a hairline box, rows split by hairlines. The Add button sits under it.";
  SETS.List = list;
}

async function buildAlert(page) {
  const c = component("Alert", "VERTICAL", { gap: 12, px: 16, py: 16, w: 460 });
  round(c, "card");
  fill(c, "surface/paper");
  await effect(c, "card");
  const head = frame("Header", "HORIZONTAL", { gap: 8, align: "CENTER" });
  const title = await text("The save didn't go through", "ui", "text/primary", "Title");
  const action = inst("Button", "Tone=Ink, Size=Small, State=Default", { Label: "Reload", "Show icon": false });
  action.name = "Action";
  add(head, icon("circle-alert", "status/bad"), title, action);
  c.appendChild(head);
  head.layoutSizingHorizontal = "FILL";
  fillWidth(title);
  const problems = frame("Problems", "VERTICAL", { gap: 6, pt: 12 });
  problems.strokes = [paint("line/divider")];
  problems.strokeAlign = "INSIDE";
  problems.strokeTopWeight = 1;
  problems.strokeLeftWeight = 0;
  problems.strokeRightWeight = 0;
  problems.strokeBottomWeight = 0;
  for (const [p, msg] of [["experience.items.2.role", "Required"], ["hero.title", "80 characters at most"]]) {
    const r = frame("Problem", "HORIZONTAL", { gap: 8, align: "CENTER" });
    add(r, dotShape("Bad", 6), await text(p, "path", "text/primary", "Path"), await text(msg, "uiReg", "text/body", "Message"));
    problems.appendChild(r);
  }
  c.appendChild(problems);
  problems.layoutSizingHorizontal = "FILL";
  action.isExposedInstance = true;
  page.appendChild(c);
  c.description = 'The save error (editor/document-editor.tsx, role="alert"): a white card with a red alert icon, the reason, an action, and the fields that failed.';
  addTextProp(c, "Title", "The save didn't go through", "Title");
  addBoolProp(c, "Show action", true, "Action");
  SETS.Alert = c;
}

async function buildNotice(page) {
  const c = component("Notice", "HORIZONTAL", { gap: 8, px: 16, py: 12, align: "CENTER", w: 480 });
  round(c, "xl");
  fill(c, "surface/paper");
  await effect(c, "card");
  const ic = icon("circle-check", "text/primary");
  ic.visible = false;
  const message = await text("Saved. The site shows it on the next build.", "uiReg", "text/primary", "Message");
  add(c, ic, message);
  fillWidth(message);
  page.appendChild(c);
  c.description = "The projects board's notice (projects-board.tsx): one short white message after an action.";
  addTextProp(c, "Message", "Saved. The site shows it on the next build.", "Message");
  addBoolProp(c, "Show icon", false, "Icon");
  addSwapProp(c, "Icon", "circle-check");
  SETS.Notice = c;
}

async function buildSkeleton(page) {
  const shapes = { Line: ["surface/inset", 1, 160, 12, "full"], Title: ["surface/inset", 1, 256, 32, "md"], Field: ["surface/inset", 0.5, 280, 36, "md"], Card: ["surface/paper", 0.6, 320, 160, "card"] };
  const variants = [];
  for (const [shape, [color, op, w, h, r]] of Object.entries(shapes)) {
    const c = component(`Shape=${shape}`, null, { w, h });
    round(c, r);
    fill(c, color, op);
    page.appendChild(c);
    variants.push(c);
  }
  combine("Skeleton", variants, page, 2, "EditorSkeleton / SidebarSkeleton: still grey blocks in the shape of what's loading. No shimmer.");
}

// ---------------------------------------------------------------------------------------------------------------------
// Documentation. Every component gets a frame like a design-system page: what it is and where it lives in code,
// its variants, a properties table read from the component, do and don't, and examples in both themes.
// ---------------------------------------------------------------------------------------------------------------------

const DOC_W = 1200;

async function docHeader(crumb, title, description, code) {
  const head = frame("Header", "VERTICAL", { gap: 12 });
  const d = await text(description, "body", "text/body", "Description");
  add(head, await text(crumb, "label", "text/caption", "Breadcrumb"), await text(title, "display", "text/primary", "Title"), d);
  if (code) head.appendChild(await text(code, "path", "text/caption", "Code"));
  return { head, fillTexts: [d] };
}

async function docShell(crumb, title, description, code) {
  const doc = frame(title, "VERTICAL", { gap: 56, px: 64, py: 64, w: DOC_W });
  fill(doc, "surface/page");
  const { head, fillTexts } = await docHeader(crumb, title, description, code);
  doc.appendChild(head);
  head.layoutSizingHorizontal = "FILL";
  for (const t of fillTexts) fillWidth(t);
  return doc;
}

async function block(doc, title, sub, nodes) {
  const b = frame(title, "VERTICAL", { gap: 20 });
  doc.appendChild(b);
  b.layoutSizingHorizontal = "FILL";
  const h = await text(title, "docHeading", "text/primary", "Title");
  b.appendChild(h);
  if (sub) { const s = await text(sub, "small", "text/body", "Description"); b.appendChild(s); fillWidth(s); }
  for (const n of nodes) b.appendChild(n);
  return b;
}

function board(name, dir) {
  const f = frame(name, dir || "HORIZONTAL", { gap: 32, px: 32, py: 32, wrap: (dir || "HORIZONTAL") === "HORIZONTAL" });
  round(f, "card");
  fill(f, "surface/panel");
  f.counterAxisSpacing = 32;
  return f;
}

const ICON_NAME = () => Object.fromEntries(Object.entries(IC).map(([name, c]) => [c.id, name]));
async function propertiesTable(setNames) {
  const table = frame("Properties", "VERTICAL");
  const names = ICON_NAME();
  const row = async (cells, header) => {
    const r = frame(header ? "Head" : "Row", "HORIZONTAL", { gap: 16, py: 10, align: "CENTER" });
    if (!header) {
      r.strokes = [paint("line/divider")];
      r.strokeAlign = "INSIDE";
      r.strokeTopWeight = 1;
      r.strokeLeftWeight = 0;
      r.strokeRightWeight = 0;
      r.strokeBottomWeight = 0;
    }
    const widths = [220, 140, 160];
    for (let i = 0; i < cells.length; i++) {
      const style = header ? "label" : i === 0 ? "ui" : i === 1 ? "path" : "uiReg";
      const t = await text(cells[i], style, header || i === 1 ? "text/caption" : i === 0 ? "text/primary" : "text/body", "Cell");
      r.appendChild(t);
      if (i < 2) { t.resize(widths[i], t.height); t.textAutoResize = "HEIGHT"; }
      else fillWidth(t);
    }
    table.appendChild(r);
    r.layoutSizingHorizontal = "FILL";
  };
  await row(["Property", "Type", "Values · default first"], true);
  let any = false;
  for (const setName of setNames) {
    const owner = SETS[setName];
    const defs = owner.componentPropertyDefinitions;
    for (const [key, def] of Object.entries(defs)) {
      any = true;
      const name = (setNames.length > 1 ? setName + " · " : "") + key.split("#")[0];
      let values;
      if (def.type === "VARIANT") values = [def.defaultValue, ...def.variantOptions.filter((v) => v !== def.defaultValue)].join(" · ");
      else if (def.type === "INSTANCE_SWAP") values = `Any icon · ${names[def.defaultValue] || "icon"}`;
      else if (def.type === "BOOLEAN") values = def.defaultValue ? "On · off" : "Off · on";
      else values = `"${def.defaultValue}"`;
      await row([name, { VARIANT: "variant", TEXT: "text", BOOLEAN: "boolean", INSTANCE_SWAP: "instance swap" }[def.type] || def.type.toLowerCase(), values]);
    }
  }
  if (!any) await row(["None", "—", "A fixed composition: edit its nested instances."]);
  return table;
}

async function usage(dos, donts) {
  const wrap = frame("Usage", "HORIZONTAL", { gap: 24, align: "MIN" });
  for (const [title, tone, items] of [["Do", "Ok", dos], ["Don't", "Bad", donts]]) {
    const col = frame(title, "VERTICAL", { gap: 12, px: 24, py: 24 });
    round(col, "card");
    fill(col, "surface/paper");
    const head = frame("Head", "HORIZONTAL", { gap: 8, align: "CENTER" });
    add(head, dotShape(tone, 8), await text(title, "cardTitle", "text/primary", "Title"));
    col.appendChild(head);
    for (const item of items) {
      const t = await text(item, "small", "text/body", "Item");
      col.appendChild(t);
      fillWidth(t);
    }
    wrap.appendChild(col);
    col.layoutSizingHorizontal = "FILL";
  }
  return wrap;
}

async function examples(doc, nodes, vertical) {
  const light = frame("Light · Frost", "VERTICAL", { gap: 16, px: 32, py: 32 });
  round(light, "card");
  fill(light, "surface/panel");
  const label = await text("Light · Frost", "label", "text/caption", "Theme");
  const row = frame("Examples", vertical ? "VERTICAL" : "HORIZONTAL", { gap: 24, align: vertical ? "MIN" : "CENTER", wrap: !vertical });
  if (!vertical) row.counterAxisSpacing = 24;
  for (const n of nodes) row.appendChild(n);
  add(light, label, row);
  const b = await block(doc, "Examples", "The same instances in both themes. The dark board is bound to the Color · Dark (Graphite) variables.", [light]);
  light.layoutSizingHorizontal = "FILL";
  row.layoutSizingHorizontal = "FILL";
  const dark = light.clone();
  dark.name = "Dark · Graphite";
  b.appendChild(dark);
  dark.layoutSizingHorizontal = "FILL";
  const darkLabel = dark.findOne((n) => n.type === "TEXT" && n.name === "Theme");
  if (darkLabel) darkLabel.characters = "Dark · Graphite";
  await toDark(dark);
}

async function componentDoc(entry) {
  const doc = await docShell(`Components / ${entry.group}`, entry.name, entry.description, entry.code);
  const variants = board("Variants");
  for (const n of entry.sets) variants.appendChild(SETS[n]);
  await block(doc, entry.sets.length > 1 ? "Components" : "Variants", entry.sets.length > 1 ? `${entry.sets.join(", ")}: the main components. Use instances of them.` : "The main component. Use instances of it, never a copy.", [variants]);
  variants.layoutSizingHorizontal = "FILL";
  const table = await propertiesTable(entry.sets);
  await block(doc, "Properties", "Read from the component, so it always matches what Figma offers.", [table]);
  table.layoutSizingHorizontal = "FILL";
  const use = await usage(entry.do, entry.dont);
  await block(doc, "Usage", null, [use]);
  use.layoutSizingHorizontal = "FILL";
  await examples(doc, await entry.examples(), entry.vertical);
  return doc;
}

// Helpers for examples.
function btn(tone, label, iconName, opts) {
  opts = opts || {};
  const values = { Label: label, "Show icon": !!iconName };
  if (iconName) values.Icon = IC[iconName].id;
  const b = inst("Button", `Tone=${tone}, Size=${opts.size || "Default"}, State=${opts.state || "Default"}`, values);
  tint(b, tone === "Ink" ? "text/on-ink" : tone === "Ghost" && opts.state !== "Hover" ? "text/body" : "text/primary");
  return b;
}
function hstack(name, nodes, gap) {
  const f = frame(name, "HORIZONTAL", { gap: gap === undefined ? 12 : gap, align: "CENTER" });
  for (const n of nodes) f.appendChild(n);
  return f;
}
function vstack(name, nodes, gap, w) {
  const f = frame(name, "VERTICAL", { gap: gap === undefined ? 12 : gap, w });
  if (w) f.layoutSizingVertical = "HUG";
  for (const n of nodes) { f.appendChild(n); if (w && "layoutSizingHorizontal" in n) n.layoutSizingHorizontal = "FILL"; }
  return f;
}
function cardFrame(name, nodes, w) {
  const c = frame(name, "VERTICAL", { gap: 0, px: 24, py: 24, w });
  round(c, "card");
  fill(c, "surface/paper");
  c.layoutSizingVertical = "HUG";
  for (const n of nodes) { c.appendChild(n); n.layoutSizingHorizontal = "FILL"; }
  return c;
}

// The component pages, in their display order by group. code: where it lives. build runs in BUILD_ORDER.
const GROUPS = ["Actions", "Forms", "Navigation", "Data display", "Status and labels", "Feedback", "Layout"];
const DOCS = [
  { name: "Button", group: "Actions", sets: ["Button"], code: "DashButton, DashLink, CardLink · src/components/dashboard/ui.tsx", build: buildButton,
    description: "The dashboard's pill button. Ink is the one action of an area, White the raised secondary, Outline and Ghost are quiet. Small is the 32px card link.",
    do: ["Use one Ink button per area: the save, the main link.", "Put a key hint inside the main action when it has a shortcut (Save changes · Ctrl S).", "Keep labels to a verb and a noun: View site, New project."],
    dont: ["Don't put two Ink buttons side by side; make the second White or Outline.", "Don't use lime for a button: lime is a status fill, not an action.", "Don't hide a disabled button; fade it so people see the action exists."],
    examples: async () => [btn("Ink", "Save changes"), btn("White", "View page", "arrow-up-right"), btn("Outline", "New project", "plus"), btn("Ghost", "Revert", "rotate-ccw"), btn("Ink", "Save changes", null, { state: "Disabled" }), btn("Outline", "All 9", "arrow-right", { size: "Small" })] },
  { name: "Icon button", group: "Actions", sets: ["Icon button"], code: "iconButton · src/components/dashboard/editor/fields.tsx", build: buildIconButton,
    description: "A 32px square for move and remove beside list entries.",
    do: ["Give it an aria-label in code (Move item 2 up).", "Disable it at the ends of a list instead of hiding it."],
    dont: ["Don't use it for the main action of an area.", "Don't mix icon buttons and pill buttons in one row of list controls."],
    examples: async () => [hstack("Row", [inst("Icon button", "State=Default", { Icon: IC["arrow-up"].id }), inst("Icon button", "State=Default", { Icon: IC["arrow-down"].id }), inst("Icon button", "State=Hover"), inst("Icon button", "State=Disabled", { Icon: IC["arrow-up"].id })], 4)].map((r) => { r.children.forEach((b, i) => { if (i < 2 || i === 3) tint(b, "text/caption"); }); return r; }) },
  { name: "Add button", group: "Actions", sets: ["Add button"], code: "ListControl / StringsInput · src/components/dashboard/editor/fields.tsx", build: buildAddButton,
    description: "The quiet link that adds an entry to a list.",
    do: ["Place it directly under the list it adds to.", "Name what it adds: Add role, Add tool."],
    dont: ["Don't make it Ink: adding is secondary to saving."],
    examples: async () => [inst("Add button", "State=Default", { Label: "Add role" }), inst("Add button", "State=Hover", { Label: "Add tool" })] },
  { name: "Theme toggle", group: "Actions", sets: ["Theme toggle"], code: "ThemeToggle · src/components/layout/theme-toggle.tsx · src/lib/theme.ts", build: buildThemeToggle,
    description: "Switches between Frost (light, the default) and Graphite (dark). The choice is kept in localStorage and followed by other tabs.",
    do: ["Show the theme you'd switch to: a moon in light, a sun in dark.", "Keep it in the rail on desktop and the bar on phones."],
    dont: ["Don't follow the system setting: light is the default on purpose."],
    examples: async () => [inst("Theme toggle", "Theme=Light"), inst("Theme toggle", "Theme=Dark")] },

  { name: "Input", group: "Forms", sets: ["Input"], code: "inputClass · src/components/dashboard/editor/fields.tsx", build: buildInput,
    description: "Text, select and textarea fields: inset grey that turns white with a 2px ink ring on focus.",
    do: ["Use mono for paths, slugs and IDs.", "Let the textarea grow with its text (field-sizing: content)."],
    dont: ["Don't put a border on a resting field; the inset grey is the field.", "Don't use placeholder text as the label."],
    examples: async () => [inst("Input", "Type=Text, State=Focus", { Value: "Designer first" }), inst("Input", "Type=Select, State=Default"), inst("Input", "Type=Textarea, State=Default")] },
  { name: "Field", group: "Forms", sets: ["Field"], code: "FieldShell · src/components/dashboard/editor/fields.tsx", build: buildField,
    description: "A label, the control and an optional hint.",
    do: ["Say what the value is for in the hint (Shown as the section title).", "Keep labels short and in sentence case."],
    dont: ["Don't repeat the label in the hint."],
    examples: async () => [inst("Field", null, { Label: "Title" }), inst("Field", null, { Label: "Eyebrow", "Show hint": false })] },
  { name: "Placeholder field", group: "Forms", sets: ["Placeholder field"], code: "Placeholder · src/components/dashboard/editor/fields.tsx", build: buildPlaceholderField,
    description: "An optional field with no value waits as a dashed button. Pressing it adds the value and shows the real control.",
    do: ["Use it for optional values only.", "Start the label with Add."],
    dont: ["Don't use it for required fields: show the empty control instead."],
    examples: async () => [inst("Placeholder field", "State=Default", { Label: "Add a subtitle" }), inst("Placeholder field", "State=Hover", { Label: "Add a link" })] },
  { name: "Image field", group: "Forms", sets: ["Image field"], code: "ImageInput, ImagePicker · src/components/dashboard/editor", build: buildImageField,
    description: "A thumbnail that opens the image picker, and the path in mono, so an image can be picked or typed.",
    do: ["Show the chosen image as the thumbnail.", "Keep paths inside public/images."],
    dont: ["Don't hide the path: people check it."],
    examples: async () => [inst("Image field")] },
  { name: "List item input", group: "Forms", sets: ["List item input"], code: "StringsInput · src/components/dashboard/editor/fields.tsx", build: buildListItemInput, vertical: true,
    description: "One entry in a list of strings, numbered, with move and remove buttons.",
    do: ["Number entries with two digits: 01, 02.", "Disable Move up on the first entry and Move down on the last."],
    dont: ["Don't drag to reorder without the buttons: keyboards need them."],
    examples: async () => ["Designing digital experiences", "Product thinking", "Design systems"].map((v, i) => { const r = inst("List item input", null, { Index: String(i + 1).padStart(2, "0") }); props(SETS.Input, nested(r, "Input"), { Value: v }); return r; }) },
  { name: "Switch", group: "Forms", sets: ["Switch"], code: "boolean field · src/components/dashboard/editor/fields.tsx", build: buildSwitch,
    description: "A 40 × 24 track for yes-or-no values. On is ink with a lime knob.",
    do: ["Say what's switched on in the label (Show the details page)."],
    dont: ["Don't use a switch for a choice between two named options; use chips."],
    examples: async () => [inst("Switch", "State=On"), inst("Switch", "State=Off")] },
  { name: "Option chip", group: "Forms", sets: ["Option chip"], code: "choice and multi-choice fields · src/components/dashboard/editor/fields.tsx", build: buildChip,
    description: "Pick one or several options. Selected chips are ink.",
    do: ["Use it when there are few options (up to about 6).", "Keep option labels short."],
    dont: ["Don't use lime for selected: selection is ink."],
    examples: async () => [hstack("Chips", [inst("Option chip", "State=Selected"), inst("Option chip", "State=Default", { Label: "Graphic Design" }), inst("Option chip", "State=Default", { Label: "Branding" })], 6)] },

  { name: "Tab", group: "Navigation", sets: ["Tab"], code: "TabLinks · src/components/dashboard/ui.tsx", build: buildTab,
    description: "Underlined tabs between a page's sections, with a mono count; a small ink dot marks unsaved changes.",
    do: ["Show the count of entries when a section is a list.", "Mark unsaved sections with the dot."],
    dont: ["Don't use more than one row of tabs; let them scroll sideways."],
    examples: async () => [hstack("Tabs", [inst("Tab", "State=Inactive", { Label: "Hero", "Show count": false }), inst("Tab", "State=Inactive", { Label: "Expertise", Count: "4" }), inst("Tab", "State=Active", { Label: "Experience", Count: "5", Unsaved: true }), inst("Tab", "State=Inactive", { Label: "Tools", Count: "4" })], 20)] },
  { name: "Nav row", group: "Navigation", sets: ["Nav row"], code: "NavRow · src/components/dashboard/sidebar.tsx", build: buildNavRow,
    description: "A place in the sidebar with an icon and a count. The current place is white and raised; a lime count means it needs you.",
    do: ["Use the lime count only for what needs attention.", "Keep one current place."],
    dont: ["Don't add a place without an icon."],
    examples: async () => {
      const side = frame("Sidebar", "VERTICAL", { gap: 4, px: 12, py: 12 });
      round(side, "card");
      fill(side, "surface/frame");
      const current = inst("Nav row", "State=Current", { Label: "Overview" });
      props(SETS["Count badge"], nested(current, "Badge"), { Style: "Lime", Count: "8" });
      const rows = [current, inst("Nav row", "State=Default", { Label: "Projects", Icon: IC["folder-kanban"].id }), inst("Nav row", "State=Default", { Label: "Home", Icon: IC.house.id, "Show count": false }), inst("Nav row", "State=Default", { Label: "Settings", Icon: IC["settings-2"].id, "Show count": false })];
      props(SETS["Count badge"], nested(rows[1], "Badge"), { Count: "9" });
      for (const r of rows.slice(1)) tint(r, "text/body");
      for (const r of rows) side.appendChild(r);
      return [side];
    } },
  { name: "Search field", group: "Navigation", sets: ["Search field"], code: "Sidebar search · src/components/dashboard/sidebar.tsx", build: buildSearch,
    description: "Opens the command menu. The key hint reads Ctrl K, or ⌘K on a Mac.",
    do: ["Show the shortcut in the field."],
    dont: ["Don't make it a real text input: it's a button that opens the menu."],
    examples: async () => [inst("Search field")] },
  { name: "Rail", group: "Navigation", sets: ["Rail item", "Rail"], code: "Rail · src/components/dashboard/rail.tsx", build: buildRail,
    description: "The ink column of places at the far left on desktop, with the theme toggle under it. It stays ink in both themes.",
    do: ["Keep the rail's places the same as the sidebar's.", "Use lime only for the current place's bar."],
    dont: ["Don't put text in the rail; the sidebar carries the labels."],
    examples: async () => [inst("Rail")] },
  { name: "Command menu", group: "Navigation", sets: ["Command item", "Command menu"], code: "CommandMenu · src/components/dashboard/command-menu.tsx", build: buildCommandMenu,
    description: "Search everything and jump there. Ctrl K / ⌘K opens it; arrows move, Enter goes, Esc closes.",
    do: ["Show where each result lives (its path in mono).", "Keep the active row on the panel grey with ↵."],
    dont: ["Don't leave an empty list silent: say that nothing matches."],
    examples: async () => [inst("Command menu")] },

  { name: "Card", group: "Data display", sets: ["Card"], code: "Card, CardHeader · src/components/dashboard/ui.tsx", build: buildCard,
    description: "A white 20px-radius card on the grey frame, with a title, a count and a card link.",
    do: ["Lead with the title and the count; put the link at the top right.", "Split rows with hairlines."],
    dont: ["Don't nest cards.", "Don't put a second shadow inside a card."],
    examples: async () => [inst("Card")] },
  { name: "Table", group: "Data display", sets: ["Table header", "Table row"], code: "Projects table · src/components/dashboard/projects/projects-board.tsx, overview.tsx", build: buildTable, vertical: true,
    description: "Projects in rows: folder, name and slug, how complete it is, and its status.",
    do: ["Use mono labels for column heads.", "Hide the less useful columns on small screens."],
    dont: ["Don't colour whole rows by status; the pill carries it."],
    examples: async () => {
      const rows = [inst("Table header")];
      for (const [name, slug, tone, status] of [["Mobile applications", "mobile-applications", "Ok", "Ready"], ["Scanner applications", "scanner-applications", "Idle", "Close-ups"], ["Web applications", "web-applications", "Bad", "Missing cover"]]) {
        const r = inst("Table row", null, { Name: name, Slug: slug });
        props(SETS["Status pill"], nested(r, "Status"), { Tone: tone, Label: status });
        rows.push(r);
      }
      return [cardFrame("Projects table", rows, 688)];
    } },
  { name: "List", group: "Data display", sets: ["List row", "List"], code: "ListControl · src/components/dashboard/editor/fields.tsx", build: buildList, vertical: true,
    description: "A list field's entries in a hairline box, each with move and remove buttons, and Add under it.",
    do: ["Show the entry's headline, not its first field."],
    dont: ["Don't use a card for each entry; rows keep the list scannable."],
    examples: async () => [inst("List"), inst("Add button", "State=Default", { Label: "Add role" })] },
  { name: "Stat", group: "Data display", sets: ["Stat"], code: "Overview · src/components/dashboard/overview.tsx", build: buildStat,
    description: "The overview's headline number, the share in a lime pill, a sentence, and facts on dashed rules.",
    do: ["Use one stat per card.", "Say what the number counts in the sentence."],
    dont: ["Don't use the stat size for anything else."],
    examples: async () => [cardFrame("Stat card", [inst("Stat")], 304)] },
  { name: "Mark strip", group: "Data display", sets: ["Mark", "Mark strip"], code: "MarkStrip · src/components/dashboard/ui.tsx", build: buildMarkStrip,
    description: "One 3px bar per field, so a row shows how complete it is at a glance.",
    do: ["Mark required fields that are missing in red."],
    dont: ["Don't use it as a progress bar; each bar is a field."],
    examples: async () => [inst("Mark strip")] },
  { name: "Fill chart", group: "Data display", sets: ["Chart dot", "Chart tooltip"], code: "FillChart · src/components/dashboard/overview.tsx", build: buildFillChart,
    description: "Fields filled by page section: a column of dots per section, with an ink tooltip on hover or focus.",
    do: ["Let each column be focusable; the tooltip shows on focus too.", "Say what a dot stands for when it groups fields (1 dot ≈ 3 fields)."],
    dont: ["Don't add colours per section; ink and rings are enough."],
    examples: async () => {
      const chart = frame("Chart", "HORIZONTAL", { gap: 6, align: "MAX" });
      for (const [filled, empty] of [[4, 2], [6, 0], [3, 3], [5, 1], [2, 4], [4, 0]]) {
        const col = frame("Column", "VERTICAL", { gap: 4 });
        for (let i = 0; i < empty; i++) col.appendChild(inst("Chart dot", "Tone=Empty"));
        for (let i = 0; i < filled; i++) col.appendChild(inst("Chart dot", "Tone=Filled"));
        chart.appendChild(col);
      }
      return [inst("Chart tooltip"), chart];
    } },

  { name: "Status pill", group: "Status and labels", sets: ["Status pill"], code: "StatusPill · src/components/dashboard/ui.tsx", build: buildStatusPill,
    description: "A grey pill with a status dot. Attention is the one lime fill of an area, with ink text.",
    do: ["Say the status in words; the dot only supports it.", "Use Attention once per area."],
    dont: ["Don't use lime text or a lime dot on its own on light."],
    examples: async () => [inst("Status pill", "Tone=Ok", { Label: "Ready" }), inst("Status pill", "Tone=Idle", { Label: "Close-ups" }), inst("Status pill", "Tone=Bad", { Label: "Missing cover" }), inst("Status pill", "Tone=Attention")] },
  { name: "Dot", group: "Status and labels", sets: ["Dot"], code: "Dot · src/components/dashboard/ui.tsx", build: buildDot,
    description: "Status as a dot: ok is lime with an ink ring (lime alone is invisible on light), bad is red, idle a hollow ring, ink is filled.",
    do: ["Pair a dot with words."],
    dont: ["Don't drop the ink ring from the lime dot."],
    examples: async () => [hstack("Dots", [inst("Dot", "Tone=Ok"), inst("Dot", "Tone=Bad"), inst("Dot", "Tone=Idle"), inst("Dot", "Tone=Ink")])] },
  { name: "Count badge", group: "Status and labels", sets: ["Count badge"], code: "CountBadge · src/components/dashboard/ui.tsx", build: buildCountBadge,
    description: "A round mono count. Lime means it needs you; Inset sits beside card titles.",
    do: ["Use Lime only for counts that need action."],
    dont: ["Don't show a zero; hide the badge."],
    examples: async () => [inst("Count badge", "Style=Plain"), inst("Count badge", "Style=Lime"), inst("Count badge", "Style=Inset", { Count: "12" })] },
  { name: "Kbd", group: "Status and labels", sets: ["Kbd"], code: "Kbd, InkKbd, ModKey · src/components/dashboard/ui.tsx", build: buildKbd,
    description: "A key hint. Ink sits inside ink buttons. ModKey shows Ctrl or ⌘ for the platform.",
    do: ["Write keys as people press them: Ctrl S, Esc."],
    dont: ["Don't show key hints on phones."],
    examples: async () => [inst("Kbd", "Style=Default"), inst("Kbd", "Style=Default", { Key: "Esc" }), inst("Kbd", "Style=Ink", { Key: "Ctrl S" })] },
  { name: "Mono label", group: "Status and labels", sets: ["Mono label"], code: "MonoLabel · src/components/dashboard/ui.tsx", build: buildMonoLabel,
    description: "Breadcrumbs, table heads and small facts in the system's mono voice.",
    do: ["Use it for paths and labels that name things."],
    dont: ["Don't use it for sentences."],
    examples: async () => [inst("Mono label"), inst("Mono label", null, { Label: "src/content/data/home.json" })] },

  { name: "Banner", group: "Feedback", sets: ["Banner"], code: "Banner · src/components/dashboard/ui.tsx", build: buildBanner, vertical: true,
    description: "A sentence with an action, on an inset strip or a white card, under the page header.",
    do: ["Say what's true and what to do about it in one sentence."],
    dont: ["Don't stack banners; show the most important one."],
    examples: async () => [inst("Banner", "Tone=White"), inst("Banner", "Tone=Inset")] },
  { name: "Alert", group: "Feedback", sets: ["Alert"], code: 'role="alert" · src/components/dashboard/editor/document-editor.tsx', build: buildAlert,
    description: "The save error: the reason, an action, and the fields that failed in mono.",
    do: ["List each failing field with its path.", "Offer the one action that fixes it."],
    dont: ["Don't fill the card red; red is the icon and the dots."],
    examples: async () => [inst("Alert")] },
  { name: "Notice", group: "Feedback", sets: ["Notice"], code: "Projects board notice · src/components/dashboard/projects/projects-board.tsx", build: buildNotice,
    description: "One short white message after an action.",
    do: ["Keep it to one sentence."],
    dont: ["Don't use it for errors; use Alert."],
    examples: async () => [inst("Notice")] },
  { name: "Skeleton", group: "Feedback", sets: ["Skeleton"], code: "EditorSkeleton, SidebarSkeleton, RailSkeleton · src/components/dashboard", build: buildSkeleton,
    description: "Still grey blocks in the shape of what's loading, with no shimmer.",
    do: ["Match the shape of the content that replaces it."],
    dont: ["Don't animate it."],
    examples: async () => [vstack("Editor loading", [inst("Skeleton", "Shape=Line"), inst("Skeleton", "Shape=Title"), inst("Skeleton", "Shape=Field"), inst("Skeleton", "Shape=Card")], 12)] },

  { name: "Page header", group: "Layout", sets: ["Page header"], code: "PageHeader · src/components/dashboard/ui.tsx", build: buildPageHeader, vertical: true,
    description: "The top of every dashboard page: a mono breadcrumb, the title, one line of facts, and the actions.",
    do: ["Keep one Ink action in the header."],
    dont: ["Don't put tabs inside the header; they sit under it."],
    examples: async () => [inst("Page header")] },
  { name: "Ink tile", group: "Layout", sets: ["Ink tile"], code: "InkTile · src/components/dashboard/ui.tsx", build: buildInkTile,
    description: "An ink tile with a lime icon: the banner's mark. It stays ink in both themes.",
    do: ["Use it as the mark of a banner or an empty state."],
    dont: ["Don't use it as a button."],
    examples: async () => ["sparkles", "eye-off", "layers", "shapes"].map((n) => { const t = inst("Ink tile", null, { Icon: IC[n].id }); tint(t, "surface/lime"); return t; }) },
];
// ---------------------------------------------------------------------------------------------------------------------
// Added 2027-01-03: the dashboard inbox (src/components/dashboard/inbox/inbox-view.tsx) and the Contact dialogs'
// form parts (src/components/pages/contact-forms.tsx, src/components/forms/form-styles.ts card tone,
// src/components/ui/dialog.tsx, select.tsx). A file built before then gets them with the plugin's update mode.
// ---------------------------------------------------------------------------------------------------------------------

async function buildSegment(page) {
  const variants = [];
  for (const state of ["On", "Off"]) {
    const on = state === "On";
    const c = component(`State=${state}`, "HORIZONTAL", { gap: 4, px: 6, align: "CENTER", justify: "CENTER", h: 32 });
    round(c, "full");
    if (on) { fill(c, "surface/paper"); await effect(c, "raised"); }
    add(c, await text("All", "ui", on ? "text/primary" : "text/caption"), await text("12", "path", "text/caption", "Count"));
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Segment", variants, page, 2, "One option of a segmented control (inbox filters, the Contact dialog's Quick message / Step by step). On is the raised white pill, which slides between options in code.");
  addTextProp(set, "Label", "All");
  addBoolProp(set, "Show count", true, "Count");
  addTextProp(set, "Count", "12", "Count");
}

async function buildSegmentedControl(page) {
  await buildSegment(page);
  const c = component("Segmented control", "HORIZONTAL", { px: 4, py: 4, align: "CENTER", w: 330 });
  round(c, "full");
  fill(c, "surface/inset", 0.85);
  await effect(c, "track");
  const options = [["On", "All", "12"], ["Off", "Unread", "3"], ["Off", "Projects", "8"], ["Off", "Resume", "4"]];
  for (const [state, label, count] of options) {
    const s = inst("Segment", `State=${state}`, { Label: label, Count: count });
    s.name = label;
    c.appendChild(s);
    s.layoutSizingHorizontal = "FILL";
    s.isExposedInstance = true;
  }
  page.appendChild(c);
  c.description = "The inbox filters (inbox-view.tsx) and the Start a project dialog's two modes: a grey track (dash-inset/85, the track shadow) with equal options. Set each option's State, Label and Count.";
  SETS["Segmented control"] = c;
}

async function buildMessageRow(page) {
  const variants = [];
  for (const state of ["Default", "Current"]) {
    for (const status of ["Unread", "Read"]) {
      const unread = status === "Unread";
      const c = component(`State=${state}, Status=${status}`, "VERTICAL", { gap: 2, px: 12, py: 10, w: 330 });
      c.layoutSizingVertical = "HUG";
      round(c, "xl");
      if (state === "Current") fill(c, "surface/panel");
      const top = frame("Top", "HORIZONTAL", { gap: 10, align: "CENTER" });
      const mark = unread ? dotShape("Ink", 8) : frame("Dot", null, { w: 8, h: 8 });
      mark.name = "Dot";
      const name = await text("Alex Morgan", unread ? "uiBold" : "ui", "text/primary", "Name");
      const meta = frame("Meta", "HORIZONTAL", { gap: 6, align: "CENTER" });
      const replied = icon("reply", "text/caption", 12);
      replied.name = "Replied";
      add(meta, replied, await text("09:41", "path", "text/caption", "Time"));
      add(top, mark, name, meta);
      name.layoutSizingHorizontal = "FILL";
      name.textAutoResize = "HEIGHT";
      const bottom = frame("Bottom", "HORIZONTAL", { pl: 18 });
      const preview = await text("New project · Northwind · A dashboard for our sales team", "micro", "text/body", "Preview");
      bottom.appendChild(preview);
      add(c, top, bottom);
      top.layoutSizingHorizontal = "FILL";
      bottom.layoutSizingHorizontal = "FILL";
      fillWidth(preview);
      // One line, cut with an ellipsis, as the code's truncate.
      for (const t of [name, preview]) { t.textTruncation = "ENDING"; t.maxLines = 1; }
      page.appendChild(c);
      variants.push(c);
    }
  }
  const set = combine("Message row", variants, page, 2,
    "A message in the inbox list (inbox-view.tsx): an ink dot and a semibold name when unread, the time in mono, a reply icon once you've replied, then the form, the company and a preview. Current sits on dash-panel.");
  addTextProp(set, "Name", "Alex Morgan", "Name");
  addTextProp(set, "Time", "09:41", "Time");
  addTextProp(set, "Preview", "New project · Northwind · A dashboard for our sales team", "Preview");
  addBoolProp(set, "Replied", false, "Replied");
}

async function buildReply(page) {
  const variants = [];
  for (const method of ["Email", "Gmail"]) {
    const c = component(`Method=${method}`, "VERTICAL", { gap: 8, px: 16, py: 16, w: 420 });
    c.layoutSizingVertical = "HUG";
    round(c, "xl");
    stroke(c, "line/border", 1, "INSIDE");
    const head = frame("Head", "HORIZONTAL", { gap: 8, align: "CENTER", justify: "SPACE_BETWEEN" });
    const how = frame("Method", "HORIZONTAL", { gap: 6, align: "CENTER" });
    add(how, icon(method === "Email" ? "send" : "external-link", "text/caption", 12), await text(method === "Email" ? "Sent from the inbox" : "Opened in Gmail", "label", "text/caption", "Method"));
    add(head, how, await text("3 Jan 2027, 09:41", "path", "text/caption", "Date"));
    const body = await text("Hi Alex,\n\nThanks for the brief. I'm free from February; shall we talk on Thursday?", "small", "text/primary", "Body");
    add(c, head, body);
    head.layoutSizingHorizontal = "FILL";
    fillWidth(body);
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Reply", variants, page, 2, "A reply you sent, under the message (inbox-view.tsx, contact_replies): outlined, indented 24px in the thread, with how it went out and when.");
  addTextProp(set, "Date", "3 Jan 2027, 09:41", "Date");
  addTextProp(set, "Body", "Hi Alex,\n\nThanks for the brief. I'm free from February; shall we talk on Thursday?", "Body");
}

async function buildReplyComposer(page) {
  const c = component("Reply composer", "VERTICAL", { gap: 8, px: 12, py: 12, w: 560 });
  c.layoutSizingVertical = "HUG";
  round(c, "xl");
  fill(c, "surface/panel");
  const head = frame("Head", "HORIZONTAL", { gap: 8, px: 4, align: "CENTER", justify: "SPACE_BETWEEN" });
  const label = inst("Mono label", null, { Label: "Reply" });
  add(head, label, await text("To alex@company.com · Re: New project", "micro", "text/caption", "To"));
  const box = frame("Field", "VERTICAL", { px: 12, py: 12, h: 136 });
  round(box, "lg");
  fill(box, "surface/paper");
  await effect(box, "raised");
  const body = await text("Hi Alex,\n\nThanks for the brief. I'm free from February; shall we talk on Thursday?", "small", "text/primary", "Body");
  box.appendChild(body);
  const note = await text("Their message is quoted under your reply.", "micro", "text/caption", "Note");
  const actions = frame("Actions", "HORIZONTAL", { gap: 8, align: "CENTER" });
  const spacer = frame("Spacer", null, { w: 8, h: 8 });
  add(actions, btn("Ink", "Send", "send"), btn("White", "Open in Gmail", "external-link"), spacer, await text("Email app", "uiReg", "text/body", "Email app"));
  spacer.layoutGrow = 1;
  add(c, head, box, note, actions);
  for (const n of [head, box, actions]) n.layoutSizingHorizontal = "FILL";
  fillWidth(body);
  fillWidth(note);
  page.appendChild(c);
  c.description = "Reply under a message (inbox-view.tsx): the box starts with \"Hi <first name>,\". Send (Ctrl Enter) emails it from your Gmail; Open in Gmail fills in a Gmail draft; both save it as a Reply. Email app opens the mail app and saves nothing. Send is disabled until GMAIL_APP_PASSWORD is set.";
  addTextProp(c, "To", "To alex@company.com · Re: New project", "To");
  addTextProp(c, "Body", "Hi Alex,\n\nThanks for the brief. I'm free from February; shall we talk on Thursday?", "Body");
  addBoolProp(c, "Show note", true, "Note");
  SETS["Reply composer"] = c;
}

async function buildFormField(page) {
  const variants = [];
  const values = { Text: "Alex Morgan", Select: "Select a project type", Textarea: "Goals, timeline, budget range..." };
  for (const state of ["Default", "Focus", "Error"]) {
    for (const type of ["Text", "Select", "Textarea"]) {
      if (state === "Error" && type !== "Select") continue;
      const area = type === "Textarea";
      const c = component(`Type=${type}, State=${state}`, "VERTICAL", { gap: 6, w: 440 });
      c.layoutSizingVertical = "HUG";
      const label = await text(type === "Select" ? "Project type" : area ? "Message" : "Name", "ui", "text/primary", "Label");
      const control = frame("Control", "HORIZONTAL", { gap: 8, px: 14, py: area ? 14 : undefined, align: area ? "MIN" : "CENTER", h: area ? 128 : 44 });
      round(control, "xl");
      fill(control, "surface/inset");
      if (state === "Focus") stroke(control, "surface/ink", 3, "OUTSIDE", 0.25);
      if (state === "Error") stroke(control, "status/bad", 1, "INSIDE");
      const value = await text(state === "Focus" && type === "Text" ? "Alex Morgan" : values[type], "small", state === "Focus" && type === "Text" ? "text/primary" : "text/caption", "Value");
      control.appendChild(value);
      if (type === "Select") control.appendChild(icon("chevron-down", "text/body"));
      add(c, label, control);
      control.layoutSizingHorizontal = "FILL";
      value.layoutSizingHorizontal = "FILL";
      value.textAutoResize = "HEIGHT";
      if (state === "Error") { const err = await text("Choose a project type.", "caption", "status/bad", "Error"); c.appendChild(err); fillWidth(err); }
      page.appendChild(c);
      variants.push(c);
    }
  }
  const set = combine("Form field", variants, page, 2,
    "The Contact dialogs' fields (form-styles.ts, card tone): a label over a 44px grey inset field with 16px corners; the message box is 128px. The placeholder is the example person, Alex Morgan. Focus shows the focus ring; a missing project type shows the error under it.");
  addTextProp(set, "Label", "Name", "Label");
  addTextProp(set, "Value", "Alex Morgan", "Value");
}

async function buildSelectMenu(page) {
  const variants = [];
  for (const state of ["Default", "Hover", "Selected"]) {
    const c = component(`State=${state}`, "HORIZONTAL", { gap: 8, pl: 12, pr: 12, align: "CENTER", w: 300, h: 40 });
    round(c, "lg");
    if (state === "Hover") fill(c, "surface/panel");
    const label = await text("UX/UI design", state === "Selected" ? "smallMedium" : "small", "text/primary");
    const check = icon("check", "text/primary");
    check.name = "Check";
    check.visible = state === "Selected";
    add(c, label, check);
    fillWidth(label);
    page.appendChild(c);
    variants.push(c);
  }
  const set = combine("Select option", variants, page, 3, "One option in the select list (ui/select.tsx): 40px, the hovered option on dash-panel, a check and medium weight on the chosen one.");
  addTextProp(set, "Label", "UX/UI design");

  const menu = component("Select menu", "VERTICAL", { px: 6, py: 6, w: 312 });
  menu.layoutSizingVertical = "HUG";
  round(menu, "xl");
  fill(menu, "surface/paper");
  await effect(menu, "dialog");
  const options = ["UX/UI design", "Brand and graphic design", "Front-end development", "Design and development", "Something else"];
  options.forEach((label, i) => {
    const o = inst("Select option", `State=${i === 0 ? "Selected" : i === 1 ? "Hover" : "Default"}`, { Label: label });
    o.name = label;
    menu.appendChild(o);
    o.layoutSizingHorizontal = "FILL";
    o.isExposedInstance = true;
  });
  page.appendChild(menu);
  menu.description = "The open select list (Start a project · Project type): it drops 4px below the Form field at the trigger's width, a white card with the dialog shadow.";
  SETS["Select menu"] = menu;
}

async function buildFormButton(page) {
  const variants = [];
  for (const tone of ["Send", "Continue"]) {
    for (const state of ["Default", "Sending"]) {
      if (tone === "Continue" && state === "Sending") continue;
      const send = tone === "Send";
      const c = component(`Tone=${tone}, State=${state}`, "HORIZONTAL", { gap: 8, pl: 24, pr: 20, align: "CENTER", h: 44 });
      round(c, "full");
      fill(c, send ? "surface/ink" : "surface/paper");
      await effect(c, send ? "ink" : "raised");
      if (state === "Sending") c.opacity = 0.7;
      const color = send ? "text/on-ink" : "text/primary";
      add(c, await text(state === "Sending" ? "Sending..." : send ? "Send message" : "Continue", "smallMedium", color), icon("arrow-right", color));
      page.appendChild(c);
      variants.push(c);
    }
  }
  const set = combine("Form button", variants, page, 3,
    "The Contact dialogs' buttons (form-styles.ts card tone, ArrowButton in ui/arrow-link.tsx): a 44px pill. Send is ink (never lime); Continue, between the brief's steps, is the raised white pill. While sending it fades to 70% and keeps focus.");
  addTextProp(set, "Label", "Send message");
  addSwapProp(set, "Icon", "arrow-right");
}

async function buildConfirm(page) {
  const c = component("Confirm", "HORIZONTAL", { gap: 8, pt: 16, align: "CENTER", w: 560 });
  c.strokes = [paint("line/divider")];
  c.strokeAlign = "INSIDE";
  c.strokeTopWeight = 1;
  c.strokeLeftWeight = 0;
  c.strokeRightWeight = 0;
  c.strokeBottomWeight = 0;
  const message = await text("Delete this message and your replies for good?", "uiReg", "text/primary", "Message");
  add(c, message, btn("Ghost", "Cancel"), btn("Ink", "Delete", "trash-2"));
  message.layoutSizingHorizontal = "FILL";
  message.textAutoResize = "HEIGHT";
  page.appendChild(c);
  c.description = "An inline confirm in place of the action's row (the inbox's Delete): the question, Cancel as a ghost button and the action in ink. No popup.";
  addTextProp(c, "Message", "Delete this message and your replies for good?", "Message");
  SETS.Confirm = c;
}

async function buildSent(page) {
  const c = component("Sent", "VERTICAL", { gap: 20, w: 440 });
  c.layoutSizingVertical = "HUG";
  const mark = frame("Mark", "HORIZONTAL", { align: "CENTER", justify: "CENTER", w: 44, h: 44 });
  round(mark, "full");
  fill(mark, "surface/ink-keep");
  mark.appendChild(icon("check", "surface/lime", 20));
  const words = frame("Words", "VERTICAL", { gap: 6 });
  const title = await text("Thank you, your message is in.", "siteTitle", "text/primary", "Title");
  const body = await text("I will get back to you by email soon.", "small", "text/body", "Body");
  add(words, title, body);
  add(c, mark, words);
  words.layoutSizingHorizontal = "FILL";
  fillWidth(title);
  fillWidth(body);
  page.appendChild(c);
  c.description = "The Contact dialogs' success state (Sent, contact-forms.tsx): an ink circle with a lime check (lime as a colour on ink), then the title and one line. It replaces the form.";
  addTextProp(c, "Title", "Thank you, your message is in.", "Title");
  addTextProp(c, "Body", "I will get back to you by email soon.", "Body");
  SETS.Sent = c;
}

async function buildDialog(page) {
  const c = component("Dialog", "VERTICAL", { gap: 20, px: 20, py: 20, w: 480 });
  c.layoutSizingVertical = "HUG";
  round(c, "frame");
  fill(c, "surface/paper");
  await effect(c, "dialog");
  const head = frame("Head", "VERTICAL", { gap: 10, pr: 40 });
  const eyebrow = frame("Eyebrow", "HORIZONTAL", { gap: 8, align: "CENTER" });
  add(eyebrow, inst("Dot", "Tone=Ok"), await text("Let's work together", "label", "text/caption", "Eyebrow"));
  const title = await text("Start a project", "panel", "text/primary", "Title");
  const intro = await text("Have a project in mind? Share a few details and I'll get back to you as soon as possible.", "small", "text/body", "Intro");
  add(head, eyebrow, title, intro);
  const content = frame("Content", "VERTICAL", { gap: 16 });
  for (const [label, value] of [["Name", "Alex Morgan"], ["Email", "alex@company.com"]]) {
    const f = inst("Form field", "Type=Text, State=Default", { Label: label, Value: value });
    content.appendChild(f);
    f.layoutSizingHorizontal = "FILL";
  }
  const send = inst("Form button", "Tone=Send, State=Default");
  content.appendChild(send);
  add(c, head, content);
  // Exposed once they're inside the component.
  for (const n of content.children) n.isExposedInstance = true;
  head.layoutSizingHorizontal = "FILL";
  content.layoutSizingHorizontal = "FILL";
  fillWidth(title);
  fillWidth(intro);
  // No auto layout: it's placed absolutely, so its 18px icon is centred by hand.
  const close = frame("Close", null, { w: 40, h: 40 });
  round(close, "full");
  fill(close, "surface/panel");
  const x = icon("x", "text/primary", 18);
  close.appendChild(x);
  x.x = 11;
  x.y = 11;
  c.appendChild(close);
  close.layoutPositioning = "ABSOLUTE";
  close.x = 480 - 12 - 40;
  close.y = 12;
  page.appendChild(c);
  c.description = "The Contact dialogs (contact-forms.tsx, ui/dialog.tsx): 480px wide, 20px padding, 28px corners, white (paper in the dark theme) with the dialog shadow over a scrim. The eyebrow's dot, the title, one intro line and a 40px close button; then the form. It follows the theme: no ink panel, no lime button.";
  addTextProp(c, "Eyebrow", "Let's work together", "Eyebrow");
  addTextProp(c, "Title", "Start a project", "Title");
  addTextProp(c, "Intro", "Have a project in mind? Share a few details and I'll get back to you as soon as possible.", "Intro");
  SETS.Dialog = c;
}

function messageRow(spec, values) {
  const r = inst("Message row", spec, values);
  return r;
}

const NEW_DOCS = [
  { name: "Form button", group: "Actions", sets: ["Form button"], code: "SendButton, Continue · src/components/pages/contact-forms.tsx, sections/project-brief.tsx (card tone)", build: buildFormButton,
    description: "The 44px buttons of the site's Contact dialogs. Send is ink with an arrow; Continue, between the brief's steps, is the raised white pill.",
    do: ["Keep one Send per form, at the end.", "Say what it sends: Send message, Send brief, Send request."],
    dont: ["Don't use a lime button in the dialogs; they follow the theme.", "Don't disable Send while it sends; fade it and ignore extra presses."],
    examples: async () => [inst("Form button", "Tone=Send, State=Default"), inst("Form button", "Tone=Send, State=Sending"), inst("Form button", "Tone=Continue, State=Default")] },
  { name: "Form field", group: "Forms", sets: ["Form field"], code: "Field · src/components/pages/contact-forms.tsx · formStyles.card.field · src/components/forms/form-styles.ts", build: buildFormField,
    description: "A label over a 44px grey inset field, as in the Start a project and Request my resume dialogs. Every placeholder uses the same example person: Alex Morgan, alex@company.com.",
    do: ["Use the same example person in every placeholder.", "Say what's wrong under the field, and move focus to it."],
    dont: ["Don't put the label inside the field as a placeholder.", "Don't use the native select; use the Select menu."],
    examples: async () => [vstack("Quick message", [inst("Form field", "Type=Text, State=Default"), inst("Form field", "Type=Text, State=Default", { Label: "Email", Value: "alex@company.com" }), inst("Form field", "Type=Select, State=Error"), inst("Form field", "Type=Textarea, State=Default")], 16, 440)], vertical: true },
  { name: "Select menu", group: "Forms", sets: ["Select option", "Select menu"], code: "Select, SelectContent, SelectItem · src/components/ui/select.tsx (shadcn) · contact-forms.tsx", build: buildSelectMenu,
    description: "The project type list: it opens 4px under its Form field at the field's width, a white card with the dialog shadow. The hovered option is grey; the chosen one has a check.",
    do: ["Keep the list short and end with a way out (Something else)."],
    dont: ["Don't let the list be wider than its field."],
    examples: async () => [vstack("Open", [inst("Form field", "Type=Select, State=Focus"), inst("Select menu")], 4, 440)], vertical: true },
  { name: "Reply composer", group: "Forms", sets: ["Reply composer"], code: "ReplyComposer · src/components/dashboard/inbox/inbox-view.tsx · src/lib/inbox-actions.ts", build: buildReplyComposer,
    description: "Write a reply under a message. Send emails it from your Gmail; Open in Gmail fills in a Gmail draft; both save it under the message. Email app opens the mail app and saves nothing.",
    do: ["Start with \"Hi <first name>,\" and quote their message under the reply.", "Say where it went after sending (Sent to …, in your Gmail Sent folder)."],
    dont: ["Don't enable Send without GMAIL_APP_PASSWORD; say how to set it up."],
    examples: async () => [inst("Reply composer")], vertical: true },
  { name: "Segmented control", group: "Navigation", sets: ["Segment", "Segmented control"], code: "Inbox filters · inbox-view.tsx · ProjectForms modes · contact-forms.tsx", build: buildSegmentedControl,
    description: "A grey track of equal options; the current one is the raised white pill. The inbox filters show a count per option.",
    do: ["Use it for two to four views of the same list or form.", "Show counts when they help choose."],
    dont: ["Don't use it to move between pages; use Tabs or the sidebar."],
    examples: async () => {
      const two = frame("Modes", "HORIZONTAL", { px: 4, py: 4, w: 440 });
      round(two, "full");
      fill(two, "surface/inset", 0.85);
      await effect(two, "track");
      for (const [state, label] of [["On", "Quick message"], ["Off", "Step by step"]]) {
        const s = inst("Segment", `State=${state}`, { Label: label, "Show count": false });
        two.appendChild(s);
        s.layoutSizingHorizontal = "FILL";
      }
      return [inst("Segmented control"), two];
    }, vertical: true },
  { name: "Message row", group: "Data display", sets: ["Message row"], code: "Inbox list · src/components/dashboard/inbox/inbox-view.tsx", build: buildMessageRow,
    description: "A form message in the inbox list: unread has an ink dot and a semibold name, replied shows a reply icon by the time, and the preview names the form first.",
    do: ["Name the form first in the preview (New project, Project brief, Resume request).", "Keep one Current row."],
    dont: ["Don't mark unread with colour alone; the name turns semibold too."],
    examples: async () => {
      const list = frame("Inbox list", "VERTICAL", { gap: 2, px: 12, py: 12, w: 354 });
      round(list, "card");
      fill(list, "surface/paper");
      list.layoutSizingVertical = "HUG";
      const rows = [
        messageRow("State=Current, Status=Unread", {}),
        messageRow("State=Default, Status=Unread", { Name: "Sam Lee", Time: "Yesterday", Preview: "Project brief · Product Design, UX/UI Design" }),
        messageRow("State=Default, Status=Read", { Name: "Jordan Park", Time: "2 Jan", Preview: "Resume request · ABC Group · Wants your latest resume", Replied: true }),
      ];
      for (const r of rows) { list.appendChild(r); r.layoutSizingHorizontal = "FILL"; }
      return [list];
    } },
  { name: "Reply", group: "Data display", sets: ["Reply"], code: "Your replies · inbox-view.tsx · table contact_replies", build: buildReply,
    description: "A reply you sent, shown under the message, oldest first: outlined, indented, with how it went out and when.",
    do: ["Say how it went out: Sent from the inbox, or Opened in Gmail."],
    dont: ["Don't fill replies; the outline keeps them apart from their message."],
    examples: async () => [vstack("Thread", [inst("Reply", "Method=Email"), inst("Reply", "Method=Gmail", { Body: "Hi Alex,\n\nMy resume is attached." })], 8, 420)], vertical: true },
  { name: "Confirm", group: "Feedback", sets: ["Confirm"], code: "Delete confirm · src/components/dashboard/inbox/inbox-view.tsx", build: buildConfirm,
    description: "Asks before something that can't be undone, in place of the action's row: the question, Cancel and the action.",
    do: ["Say exactly what goes (this message and your replies).", "Put the action last, in ink."],
    dont: ["Don't open a popup for it.", "Don't use it for changes that can be undone."],
    examples: async () => [inst("Confirm")] },
  { name: "Sent", group: "Feedback", sets: ["Sent"], code: "Sent · src/components/pages/contact-forms.tsx", build: buildSent,
    description: "What a form turns into once it's sent: an ink circle with a lime check, the title and one line.",
    do: ["Say what happens next (I will get back to you by email soon)."],
    dont: ["Don't close the dialog by itself; people read it first."],
    examples: async () => [inst("Sent"), inst("Sent", null, { Title: "Thank you, your request is in.", Body: "I will send my resume to your email soon." })], vertical: true },
  { name: "Dialog", group: "Layout", sets: ["Dialog"], code: "InkDialog (name kept) · src/components/pages/contact-forms.tsx · src/components/ui/dialog.tsx (shadcn)", build: buildDialog,
    description: "The site's Contact dialogs (Start a project, Request my resume): 480px, 20px padding, 28px corners, white in Frost and paper in Graphite, over a scrim. The first field takes focus, not the close button.",
    do: ["Keep the intro to one sentence.", "Offer email as the other way to reach you."],
    dont: ["Don't close it on a click outside; only Close and Esc close it, so answers aren't lost.", "Don't use an ink panel or lime buttons; it follows the theme."],
    examples: async () => [inst("Dialog"), inst("Dialog", null, { Eyebrow: "For employers", Title: "Request my resume", Intro: "Leave your details and I'll send my latest resume to your email." })], vertical: true },
];
DOCS.push(...NEW_DOCS);
const NEW_BUILD_ORDER = ["Form button", "Form field", "Select menu", "Segmented control", "Message row", "Reply", "Reply composer", "Confirm", "Sent", "Dialog"];

// The inbox, put together from the components (Patterns · Inbox preview).
async function buildInboxPreview() {
  const doc = await docShell("Patterns", "Inbox preview", "The dashboard inbox (/dashboard/inbox): the messages the site's forms saved, with filters, a search, the open message, your replies and the reply box.", "src/app/dashboard/inbox/page.tsx · src/components/dashboard/inbox/inbox-view.tsx");
  const app = frame("Inbox", "HORIZONTAL", { gap: 16, px: 16, py: 16, align: "MIN" });
  round(app, "frame");
  fill(app, "surface/frame");
  const list = frame("Messages", "VERTICAL", { gap: 12, px: 12, py: 12, w: 354 });
  round(list, "card");
  fill(list, "surface/paper");
  await effect(list, "card");
  list.layoutSizingVertical = "HUG";
  const search = inst("Input", "Type=Text, State=Default", { Value: "Search name, email or text" });
  const rows = frame("Rows", "VERTICAL", { gap: 2 });
  for (const [spec, v] of [["State=Current, Status=Unread", {}], ["State=Default, Status=Unread", { Name: "Sam Lee", Time: "Yesterday", Preview: "Project brief · Product Design, UX/UI Design" }], ["State=Default, Status=Read", { Name: "Jordan Park", Time: "2 Jan", Preview: "Resume request · ABC Group · Wants your latest resume", Replied: true }]]) {
    const r = messageRow(spec, v);
    rows.appendChild(r);
    r.layoutSizingHorizontal = "FILL";
  }
  add(list, inst("Segmented control"), search, rows);
  for (const n of list.children) n.layoutSizingHorizontal = "FILL";

  const detail = frame("Message", "VERTICAL", { gap: 20, px: 24, py: 24, w: 620 });
  round(detail, "card");
  fill(detail, "surface/paper");
  await effect(detail, "card");
  detail.layoutSizingVertical = "HUG";
  const pills = hstack("Tags", [inst("Status pill", "Tone=Ok", { Label: "New project" }), inst("Status pill", "Tone=Idle", { Label: "Replied" })], 8);
  const who = frame("Who", "VERTICAL", { gap: 4 });
  add(who, await text("Alex Morgan", "title", "text/primary", "Name"), await text("alex@company.com", "value", "text/primary", "Email"));
  const actions = hstack("Actions", [btn("Ink", "Reply", "reply"), btn("White", "Mark unread", "mail")], 8);
  const message = frame("Message text", "VERTICAL", { px: 16, py: 16 });
  round(message, "xl");
  fill(message, "surface/panel");
  const words = await text("We're a small sales team and need a dashboard our reps will actually open. Could you help from February?", "small", "text/primary", "Text");
  message.appendChild(words);
  // Replies sit 24px in from their message (ml-6).
  const thread = frame("Your replies", "VERTICAL", { pl: 24 });
  const reply = inst("Reply", "Method=Email");
  thread.appendChild(reply);
  const composer = inst("Reply composer");
  add(detail, pills, who, actions, message, thread, composer);
  for (const n of [message, thread, composer]) n.layoutSizingHorizontal = "FILL";
  reply.layoutSizingHorizontal = "FILL";
  fillWidth(words);
  add(app, list, detail);
  await block(doc, "Light · Frost", null, [app]);
  const dark = app.clone();
  dark.name = "Inbox · Dark";
  await block(doc, "Dark · Graphite", null, [dark]);
  await toDark(dark);
  return doc;
}

const DOC = Object.fromEntries(DOCS.map((d) => [d.name, d]));
const BUILD_ORDER = ["Dot", "Mono label", "Kbd", "Count badge", "Status pill", "Button", "Icon button", "Add button", "Theme toggle", "Input", "Field",
  "Placeholder field", "Image field", "List item input", "Switch", "Option chip", "Tab", "Nav row", "Search field", "Rail", "Command menu", "Mark strip",
  "Fill chart", "Stat", "Table", "List", "Ink tile", "Card", "Page header", "Banner", "Alert", "Notice", "Skeleton"];
BUILD_ORDER.push(...NEW_BUILD_ORDER);

// ---------------------------------------------------------------------------------------------------------------------
// Foundations.
// ---------------------------------------------------------------------------------------------------------------------

async function toDark(root) {
  const swap = (p) => {
    const id = p.boundVariables && p.boundVariables.color && p.boundVariables.color.id;
    const name = id && V.lightName[id];
    return name ? figma.variables.setBoundVariableForPaint(p, "color", V.dark[name]) : p;
  };
  const nodes = [root, ...root.findAll(() => true)];
  for (const n of nodes) {
    if ("fills" in n && Array.isArray(n.fills) && n.fills.length) n.fills = n.fills.map(swap);
    if ("strokes" in n && Array.isArray(n.strokes) && n.strokes.length) n.strokes = n.strokes.map(swap);
    if ("effectStyleId" in n && n.effectStyleId && ES.darkById[n.effectStyleId]) await n.setEffectStyleIdAsync(ES.darkById[n.effectStyleId]);
  }
}

async function swatchColumn(theme) {
  const col = frame(theme === "light" ? "Light (Frost)" : "Dark (Graphite)", "VERTICAL", { gap: 10, px: 24, py: 24 });
  round(col, "card");
  fill(col, "surface/panel");
  col.appendChild(await text(theme === "light" ? "Light · Frost" : "Dark · Graphite", "docHeading", "text/primary", "Title"));
  for (const [name, lightPrim, darkPrim, , css] of SEMANTIC) {
    const r = frame(name, "HORIZONTAL", { gap: 12, align: "CENTER" });
    let sw;
    if (name.startsWith("text/")) {
      sw = frame("Swatch", "HORIZONTAL", { align: "CENTER", justify: "CENTER", w: 40, h: 40 });
      round(sw, "md");
      fill(sw, name === "text/on-ink" ? "surface/ink" : name === "text/on-ink-keep" ? "surface/ink-keep" : name === "text/on-lime" ? "surface/lime" : "surface/paper");
      sw.appendChild(await text("Aa", "ui", name, "Sample"));
    } else {
      sw = figma.createRectangle();
      sw.name = "Swatch";
      sw.resize(40, 40);
      round(sw, "md");
      if (name.startsWith("line/")) { fill(sw, "surface/paper"); stroke(sw, name, 2, "INSIDE"); }
      else { fill(sw, name); stroke(sw, "line/border", 1, "INSIDE"); }
    }
    const info = frame("Info", "VERTICAL", { gap: 2 });
    const hex = PRIMITIVES[theme === "light" ? lightPrim : darkPrim];
    add(info, await text(name, "ui", "text/primary", "Name"), await text(`var(${css}) · ${hex}`, "path", "text/caption", "Value"));
    add(r, sw, info);
    col.appendChild(r);
  }
  return col;
}

async function colourDoc() {
  const doc = await docShell("Foundations", "Colour", 'Grey is structure, white is what sits on top or is selected, ink is what acts, and colour only means status. Two collections hold the same names: "Color · Light (Frost)", which the components use, and "Color · Dark (Graphite)". Each variable\'s code syntax is its CSS variable.', "src/app/globals.css · :root and .dark");
  const cols = frame("Themes", "HORIZONTAL", { gap: 24, align: "MIN" });
  const light = await swatchColumn("light");
  const dark = await swatchColumn("dark");
  add(cols, light, dark);
  light.layoutSizingHorizontal = "FILL";
  dark.layoutSizingHorizontal = "FILL";
  await toDark(dark);
  await block(doc, "Semantic colours", "Light on the left, dark on the right. The -keep colours stay the same in both themes, for areas that stay ink (keep-light).", [cols]);
  cols.layoutSizingHorizontal = "FILL";
  await block(doc, "Rules", null, [await usage(
    ["Use lime as a fill with ink text, once per area, or as a colour on ink.", "Use red for a dot, a single bar or an alert icon.", "Bind every fill and stroke to a Color variable, never a primitive."],
    ["Don't use lime as text, an icon or a line on a light background.", "Don't fill a surface red.", "Don't pick a colour from Primitives; they're hidden on purpose."])]);
  doc.findOne((n) => n.name === "Usage").layoutSizingHorizontal = "FILL";
  return doc;
}

async function typeDoc() {
  const doc = await docShell("Foundations", "Typography", `Headings in ${FONT.heading} (the site's Google Sans), body and UI in ${FONT.body}, and the system's mono voice in ${FONT.mono}. Sizes follow the @theme text scale.`, "src/app/globals.css · @theme --text-*");
  const type = frame("Type scale", "VERTICAL", { gap: 20 });
  for (const [key, name, role, weight, size, lh, ls, upper] of TEXT_STYLES) {
    if (key === "display" || key === "docHeading") continue;
    const r = frame(name, "HORIZONTAL", { gap: 24, align: "CENTER" });
    const spec = frame("Spec", "VERTICAL", { gap: 2, w: 300 });
    const specName = await text(name, "ui", "text/primary", "Name");
    const specLine = await text(`${FONT[role]} ${fontName(role, weight).style} · ${size}/${Math.round((size * lh) / 100)} · ${ls}%${upper ? " · upper" : ""}`, "path", "text/caption", "Value");
    add(spec, specName, specLine);
    spec.layoutSizingVertical = "HUG";
    fillWidth(specName);
    fillWidth(specLine);
    const sample = await text(key === "stat" ? "415" : key === "title" ? "Overview" : upper ? "RN Creative / Pages" : "Designing digital experiences", key, "text/primary", "Sample");
    add(r, spec, sample);
    type.appendChild(r);
  }
  await block(doc, "Text styles", "Apply the style; don't set sizes by hand.", [type]);
  return doc;
}

async function spacingDoc() {
  const doc = await docShell("Foundations", "Spacing and radius", "Tailwind's 4px steps (the Spacing variables bind gaps and padding) and the radius tokens: 6px keys, 10px buttons and fields, 20px cards, 28px frame.", "src/app/globals.css · --spacing, --radius-*");
  const space = frame("Spacing scale", "VERTICAL", { gap: 8 });
  for (const [name, px] of SPACING) {
    const r = frame(name, "HORIZONTAL", { gap: 16, align: "CENTER" });
    const bar = figma.createRectangle();
    bar.name = "Bar";
    bar.resize(Math.max(px * 4, 2), 12);
    round(bar, "sm");
    fill(bar, "surface/ink");
    const label = await text(`${name} · ${px}px`, "path", "text/caption", "Name");
    add(r, label, bar);
    label.resize(160, label.height);
    label.textAutoResize = "HEIGHT";
    space.appendChild(r);
  }
  await block(doc, "Spacing", "Shown four times their size.", [space]);
  const radii = frame("Radius scale", "HORIZONTAL", { gap: 24, align: "MAX", wrap: true });
  radii.counterAxisSpacing = 24;
  for (const [name, px] of RADII) {
    const r = frame(name, "VERTICAL", { gap: 8, align: "CENTER" });
    const sq = figma.createRectangle();
    sq.name = "Sample";
    sq.resize(72, 72);
    round(sq, name.replace("radius/", ""));
    fill(sq, "surface/paper");
    stroke(sq, "line/border", 1, "INSIDE");
    add(r, sq, await text(`${name.replace("radius/", "")} · ${px === 9999 ? "full" : px + "px"}`, "path", "text/caption", "Name"));
    radii.appendChild(r);
  }
  await block(doc, "Radius", null, [radii]);
  radii.layoutSizingHorizontal = "FILL";
  return doc;
}

async function elevationDoc() {
  const doc = await docShell("Foundations", "Elevation", 'The dashboard\'s shadows as effect styles. The dark theme uses "Shadow · Dark/…": a faint white ring and deeper black. Cards sit on the frame; raised things sit on cards; ink casts the strongest shadow.', "src/app/globals.css · --dash-shadow-*, --shadow-soft-lg");
  for (const theme of ["light", "dark"]) {
    const r = frame(theme === "light" ? "Light" : "Dark", "HORIZONTAL", { gap: 24, px: 32, py: 32, align: "CENTER", wrap: true });
    r.counterAxisSpacing = 24;
    round(r, "card");
    fill(r, "surface/panel");
    for (const [key, css] of SHADOWS) {
      const card = frame(key, "VERTICAL", { px: 16, py: 16, gap: 4, w: 164, h: 88 });
      round(card, key === "frame" ? "frame" : "card");
      fill(card, key === "track" ? "surface/inset" : "surface/paper");
      await effect(card, key);
      add(card, await text(key, "ui", "text/primary", "Name"), await text(css, "path", "text/caption", "Value"));
      r.appendChild(card);
    }
    await block(doc, theme === "light" ? "Light · Frost" : "Dark · Graphite", null, [r]);
    r.layoutSizingHorizontal = "FILL";
    if (theme === "dark") await toDark(r);
  }
  return doc;
}

async function iconsDoc() {
  const doc = await docShell("Foundations", "Icons", `Lucide icons (lucide-react) at 16px with a 1.75 stroke, the set the dashboard imports. Every Icon property swaps between these ${Object.keys(IC).length} components. Tabler is only for brand logos.`, "lucide-react · strokeWidth={1.75}");
  const grid = frame("Icon grid", "HORIZONTAL", { gap: 12, wrap: true });
  grid.counterAxisSpacing = 12;
  for (const [name, c] of Object.entries(IC)) {
    const cellFrame = frame(name, "VERTICAL", { gap: 10, px: 12, py: 16, align: "CENTER", w: 136 });
    round(cellFrame, "lg");
    fill(cellFrame, "surface/paper");
    cellFrame.appendChild(c);
    cellFrame.appendChild(await text(name, "path", "text/caption", "Name"));
    cellFrame.layoutSizingVertical = "HUG";
    grid.appendChild(cellFrame);
  }
  await block(doc, "Set", null, [grid]);
  grid.layoutSizingHorizontal = "FILL";
  return doc;
}

async function gettingStartedDoc(mode) {
  const doc = await docShell("RN Creative / Design system", "Getting started", "How this file maps to the code, and how to use it.", null);
  const items = async (list) => {
    const f = frame("List", "VERTICAL", { gap: 10 });
    for (const line of list) {
      const r = frame("Item", "HORIZONTAL", { gap: 12, align: "MIN" });
      const bullet = frame("Bullet", "VERTICAL", { pt: 6 });
      bullet.appendChild(dotShape("Ok", 8));
      const t = await text(line, "small", "text/primary", "Text");
      add(r, bullet, t);
      f.appendChild(r);
      r.layoutSizingHorizontal = "FILL";
      fillWidth(t);
    }
    return f;
  };
  const organised = mode === "pages"
    ? ["Foundations: Colour, Typography, Spacing and radius, Elevation and Icons, one page each.", `Components: one page per component, grouped under separator pages (${GROUPS.join(", ")}).`, "Each component page has its variants, a properties table, do and don't, and examples in light and dark.", "Patterns: the dashboard preview, put together from the components."]
    : ["This file is on a plan with 3 pages, so each foundation and component is a Section instead of a page: Cover, Foundations and Components.", "Use the Sections in the layers panel (or zoom out) to move between them. Components are in columns by group.", "Each component Section has its variants, a properties table, do and don't, and examples in light and dark.", "With more pages available, run the plugin in a new file to get one page per component."];
  for (const [title, list] of [
    ["How it's organised", organised],
    ["Themes", ['Components are bound to "Color · Light (Frost)". "Color · Dark (Graphite)" has the same names with the dark values, and the dark examples use it.', "On a plan with variable modes, these can become one Color collection with Light and Dark modes: then a frame switches theme from its Appearance settings.", "Areas that stay ink in both themes (the rail, ink tiles, tooltips) use the -keep colours."]],
    ["Tokens and code", ["Each variable's code syntax is the CSS variable in src/app/globals.css, so Dev Mode shows var(--dash-inset) rather than a hex value.", "Text styles match the @theme text scale; effect styles match the --dash-shadow-* values.", "Component descriptions name the React component and file they come from."]],
    ["Rules", ["Grey is structure, white is what sits on top or is selected, ink is what acts.", "Lime is a fill with ink text, once per area, or a colour on ink. Never lime text, icons or lines on light.", "Red is a dot, a single bar or an alert icon, never a fill.", "Headings: Google Sans. Body and UI: Inter. Mono: Google Sans Code. Icons: Lucide."]],
  ]) {
    const list2 = await items(list);
    await block(doc, title, null, [list2]);
    list2.layoutSizingHorizontal = "FILL";
  }
  return doc;
}

async function buildCover() {
  const c = frame("Cover", "VERTICAL", { gap: 28, px: 96, py: 96, w: 1440 });
  round(c, "frame");
  fill(c, "surface/panel");
  const tile = SETS["Ink tile"].createInstance();
  const intro = await text("The content dashboard's parts, built from its code: src/components/dashboard and the tokens in src/app/globals.css. Light is Frost, dark is Graphite.", "body", "text/body", "Intro");
  add(c, tile, await text("RN Creative / Design system", "label", "text/caption", "Breadcrumb"), await text("Dashboard design system", "display", "text/primary", "Title"), intro);
  const chips = frame("Facts", "HORIZONTAL", { gap: 8, wrap: true });
  for (const fact of [`${DOCS.length} components`, `${Object.keys(IC).length} icons`, "Light and dark", "Bound to code tokens"]) chips.appendChild(inst("Status pill", "Tone=Ink", { Label: fact }));
  c.appendChild(chips);
  fillWidth(intro);
  chips.layoutSizingHorizontal = "FILL";
  c.layoutSizingVertical = "HUG";
  return c;
}

async function buildPreview() {
  const boardFrame = frame("Preview · Light (Frost)", "VERTICAL", { gap: 28, px: 32, py: 32, w: 1440 });
  round(boardFrame, "frame");
  fill(boardFrame, "surface/panel");
  const row = (name, gap) => frame(name, "HORIZONTAL", { gap: gap === undefined ? 12 : gap, align: "CENTER", wrap: true });
  const header = inst("Page header");
  const tabs = row("Tabs", 20);
  add(tabs, inst("Tab", "State=Inactive", { Label: "Hero", "Show count": false }), inst("Tab", "State=Inactive", { Label: "Expertise", Count: "4" }),
    inst("Tab", "State=Active", { Label: "Experience", Count: "5", Unsaved: true }), inst("Tab", "State=Inactive", { Label: "Tools", Count: "4" }));
  const banner = inst("Banner", "Tone=White");
  const split = frame("Columns", "HORIZONTAL", { gap: 24, align: "MIN" });
  const side = frame("Sidebar", "VERTICAL", { gap: 4, px: 12, py: 12 });
  round(side, "card");
  fill(side, "surface/frame");
  const current = inst("Nav row", "State=Current", { Label: "Overview" });
  props(SETS["Count badge"], nested(current, "Badge"), { Style: "Lime", Count: "8" });
  const rest = [inst("Nav row", "State=Default", { Label: "Projects", Icon: IC["folder-kanban"].id }), inst("Nav row", "State=Default", { Label: "Home", Icon: IC.house.id, "Show count": false }), inst("Nav row", "State=Default", { Label: "Settings", Icon: IC["settings-2"].id, "Show count": false })];
  props(SETS["Count badge"], nested(rest[0], "Badge"), { Count: "9" });
  for (const n of rest) tint(n, "text/body");
  add(side, inst("Search field"), current, ...rest);
  const stat = cardFrame("Stat card", [inst("Stat")], 304);
  const table = [inst("Table header")];
  for (const [name, slug, tone, status] of [["Mobile applications", "mobile-applications", "Ok", "Ready"], ["Scanner applications", "scanner-applications", "Idle", "Close-ups"], ["Web applications", "web-applications", "Bad", "Missing cover"]]) {
    const r = inst("Table row", null, { Name: name, Slug: slug });
    props(SETS["Status pill"], nested(r, "Status"), { Tone: tone, Label: status });
    table.push(r);
  }
  const tableCard = cardFrame("Projects", table, 688);
  add(split, inst("Rail"), side, stat, tableCard);
  const lower = frame("Lower", "HORIZONTAL", { gap: 24, align: "MIN" });
  const form = frame("Form", "VERTICAL", { gap: 16, w: 280 });
  const chips = row("Chips", 6);
  add(chips, inst("Option chip", "State=Selected"), inst("Option chip", "State=Default", { Label: "Graphic Design" }));
  add(form, inst("Field", null, { Label: "Title" }), inst("Input", "Type=Select, State=Default"), inst("Switch", "State=On"), chips);
  form.children[0].layoutSizingHorizontal = "FILL";
  form.children[1].layoutSizingHorizontal = "FILL";
  chips.layoutSizingHorizontal = "FILL";
  const right = frame("Right", "VERTICAL", { gap: 24 });
  add(right, form, inst("Alert"));
  add(lower, inst("Command menu"), right);
  add(boardFrame, header, tabs, banner, split, lower);
  for (const n of [header, tabs, banner]) n.layoutSizingHorizontal = "FILL";
  const dark = boardFrame.clone();
  dark.name = "Preview · Dark (Graphite)";
  await toDark(dark);
  const both = frame("Dashboard preview", "VERTICAL", { gap: 64 });
  add(both, boardFrame, dark);
  return both;
}

// ---------------------------------------------------------------------------------------------------------------------
// Pages or sections. A paid plan gets one page per foundation and component, grouped under separator pages, like a
// typical design system. The Starter plan allows 3 pages, so there the same documents are Sections on 3 pages.
// ---------------------------------------------------------------------------------------------------------------------

const FOUNDATION_DOCS = ["Colour", "Typography", "Spacing and radius", "Elevation", "Icons"];
const HOST = { mode: "pages", pages: {}, columns: {} };
const sep = (name) => `——— ${name}`;

function pagePlan() {
  const plan = ["Cover", "Getting started", sep("Foundations"), ...FOUNDATION_DOCS];
  for (const g of GROUPS) plan.push(sep(g), ...DOCS.filter((d) => d.group === g).map((d) => d.name));
  plan.push(sep("Patterns"), "Dashboard preview", "Inbox preview");
  return plan;
}

function planPages(firstPage) {
  firstPage.name = "Cover";
  HOST.pages.Cover = firstPage;
  try {
    for (const name of pagePlan().slice(1)) {
      const p = figma.createPage();
      CREATED.pages.push(p);
      p.name = name;
      HOST.pages[name] = p;
    }
    HOST.mode = "pages";
  } catch {
    // The plan allows no more pages (Starter: 3). Use Sections on 3 pages instead.
    for (const p of CREATED.pages) p.remove();
    CREATED.pages.length = 0;
    HOST.pages = { Cover: firstPage };
    for (const name of ["Foundations", "Components"]) {
      const p = figma.createPage();
      CREATED.pages.push(p);
      p.name = name;
      HOST.pages[name] = p;
    }
    HOST.mode = "sections";
  }
}

// Which page a document goes on, and which column its Section takes there.
function hostOf(name) {
  if (HOST.mode === "pages") return { page: HOST.pages[name] };
  if (name === "Cover" || name === "Getting started") return { page: HOST.pages.Cover, column: name === "Cover" ? 0 : 1 };
  if (FOUNDATION_DOCS.includes(name)) return { page: HOST.pages.Foundations, column: FOUNDATION_DOCS.indexOf(name) % 3 };
  if (name === "Dashboard preview" || name === "Inbox preview") return { page: HOST.pages.Components, column: GROUPS.length };
  return { page: HOST.pages.Components, column: GROUPS.indexOf(DOC[name].group) };
}

async function goTo(name) {
  const h = hostOf(name);
  if (figma.currentPage !== h.page) await figma.setCurrentPageAsync(h.page);
  return h.page;
}

const COL_W = 1640;
function place(name, node) {
  const h = hostOf(name);
  if (HOST.mode === "pages") {
    node.x = 0;
    node.y = 0;
    return;
  }
  const section = figma.createSection();
  section.name = name;
  h.page.appendChild(section);
  section.appendChild(node);
  node.x = 80;
  node.y = 80;
  section.resizeWithoutConstraints(Math.max(node.width + 160, 400), node.height + 160);
  const key = h.page.id;
  const cols = (HOST.columns[key] = HOST.columns[key] || {});
  const y = cols[h.column] || 0;
  section.x = h.column * COL_W;
  section.y = y;
  cols[h.column] = y + section.height + 120;
}

// ---------------------------------------------------------------------------------------------------------------------

let STEP = "starting";
const step = (name) => { STEP = name; };

// Show a message in a small window that stays open until it's closed, unlike a toast.
function report(title, body, isError) {
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  figma.showUI(
    `<div style="font:13px/1.45 Inter,system-ui,sans-serif;padding:16px;color:#151515">
      <p style="margin:0 0 8px;font-weight:600;color:${isError ? "#b3261e" : "#151515"}">${esc(title)}</p>
      <p style="margin:0;white-space:pre-wrap">${esc(body)}</p></div>`,
    { width: 400, height: isError ? 280 : 250, title: "RN Creative Design System" },
  );
}

async function undo(firstPage) {
  // Figma won't remove the page you're on, so step back to the first page before removing the others.
  await figma.setCurrentPageAsync(firstPage);
  for (const p of CREATED.pages) if (!p.removed) p.remove();
  for (const n of [...firstPage.children]) n.remove();
  firstPage.name = "Page 1";
  for (const st of CREATED.styles) st.remove();
  for (const c of CREATED.collections) c.remove();
}

// ---------------------------------------------------------------------------------------------------------------------
// Update mode (2027-01-03). In a file this plugin built, it reads the existing variables, styles, icons and components,
// then adds only what's missing: new icons (into the Icons grid), new text styles, and the pages or sections of new
// components and patterns. Existing components, instances and edits are left as they are. A failed update removes
// only what it added.
// ---------------------------------------------------------------------------------------------------------------------

const ADDED = { nodes: [], pages: [], styles: [], scopes: [], pending: null };

// Remember a page's layers before a step, so a step that fails halfway can be undone too.
function beginStep(page) {
  ADDED.pending = { page, before: new Set(page.children.map((n) => n.id)) };
}
function endStep() {
  const { page, before } = ADDED.pending;
  for (const n of page.children) if (!before.has(n.id)) ADDED.nodes.push(n);
  ADDED.pending = null;
}

async function loadExisting() {
  await figma.loadAllPagesAsync();
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const byName = Object.fromEntries(collections.map((c) => [c.name, c]));
  const need = ["Primitives", "Color · Light (Frost)", "Color · Dark (Graphite)", "Spacing", "Radius"];
  const missing = need.filter((n) => !byName[n]);
  if (missing.length) throw new Error(`The file is missing the variable collection(s) ${missing.join(", ")}. Run the plugin in a new, blank file instead.`);
  const vars = await figma.variables.getLocalVariablesAsync();
  for (const v of vars) {
    const c = collections.find((x) => x.id === v.variableCollectionId);
    if (!c) continue;
    if (c.name === "Primitives") V.prim[v.name] = v;
    if (c.name === "Color · Light (Frost)") { V.light[v.name] = v; V.lightName[v.id] = v.name; }
    if (c.name === "Color · Dark (Graphite)") V.dark[v.name] = v;
    if (c.name === "Spacing") V.space[v.valuesByMode[c.modes[0].modeId]] = v;
    if (c.name === "Radius") V.radius[v.name.replace("radius/", "")] = v;
  }
  for (const row of SEMANTIC) if (!V.light[row[0]] || !V.dark[row[0]]) throw new Error(`The colour variable ${row[0]} is missing.`);
  // 2027-01-03: the forms' error lines are red text, so status/bad may now colour text too.
  for (const theme of ["light", "dark"]) {
    const v = V[theme]["status/bad"];
    if (!v.scopes.includes("TEXT_FILL") && !v.scopes.includes("ALL_SCOPES")) { ADDED.scopes.push([v, v.scopes]); v.scopes = [...v.scopes, "TEXT_FILL"]; }
  }

  const textStyles = await figma.getLocalTextStylesAsync();
  for (const [key, name, role, weight, size, lh, ls, upper, css] of TEXT_STYLES) {
    let s = textStyles.find((x) => x.name === name);
    if (!s) {
      s = figma.createTextStyle();
      ADDED.styles.push(s);
      s.name = name;
      s.fontName = fontName(role, weight);
      s.fontSize = size;
      s.lineHeight = { unit: "PERCENT", value: lh };
      s.letterSpacing = { unit: "PERCENT", value: ls };
      if (upper) s.textCase = "UPPER";
      s.description = css;
    }
    TS[key] = s;
  }

  const effectStyles = await figma.getLocalEffectStylesAsync();
  for (const [key] of SHADOWS) {
    const title = key[0].toUpperCase() + key.slice(1);
    const l = effectStyles.find((x) => x.name === `Shadow/${title}`);
    const d = effectStyles.find((x) => x.name === `Shadow · Dark/${title}`);
    if (!l || !d) throw new Error(`The shadow style Shadow/${title} is missing.`);
    ES.light[key] = l;
    ES.dark[key] = d;
    ES.darkById[l.id] = d.id;
  }

  const comps = figma.root.findAllWithCriteria({ types: ["COMPONENT", "COMPONENT_SET"] });
  for (const c of comps) {
    if (c.type === "COMPONENT" && c.name.startsWith("Icon/")) IC[c.name.slice(5)] = c;
    else if (c.type === "COMPONENT_SET" || (c.parent && c.parent.type !== "COMPONENT_SET")) if (!SETS[c.name]) SETS[c.name] = c;
  }

  const pages = Object.fromEntries(figma.root.children.map((p) => [p.name, p]));
  if (pages.Components && pages.Foundations && !pages["Getting started"]) {
    HOST.mode = "sections";
    HOST.pages = { Cover: pages.Cover || figma.root.children[0], Foundations: pages.Foundations, Components: pages.Components };
  } else {
    HOST.mode = "pages";
    HOST.pages = pages;
  }
}

// Which documents the file has already.
function existingDocs() {
  if (HOST.mode === "pages") return new Set(figma.root.children.map((p) => p.name));
  return new Set(figma.root.findAllWithCriteria({ types: ["SECTION"] }).map((s) => s.name));
}

// New icons: components on the Icons page (or section), each in a cell of the Icon grid like the others.
async function addMissingIcons() {
  const missing = Object.keys(ICONS).filter((n) => !IC[n]);
  if (!missing.length) return [];
  const page = await goTo("Icons");
  const grid = page.findOne((n) => n.type === "FRAME" && n.name === "Icon grid");
  const before = new Set(Object.keys(IC));
  const all = ICONS;
  for (const name of missing) {
    const svgInner = all[name];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#151515" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${svgInner}</svg>`;
    const imported = figma.createNodeFromSvg(svg);
    const c = figma.createComponent();
    c.name = `Icon/${name}`;
    c.fills = [];
    c.resize(24, 24);
    for (const child of [...imported.children]) c.appendChild(child);
    imported.remove();
    for (const child of c.findAll(() => true)) if ("constraints" in child) child.constraints = { horizontal: "SCALE", vertical: "SCALE" };
    c.rescale(16 / 24);
    tint(c, "text/primary");
    c.description = `Lucide "${name}" (lucide-react), 16px, stroke 1.75. Swap it into any component's Icon property.`;
    IC[name] = c;
    if (grid) {
      const cellFrame = frame(name, "VERTICAL", { gap: 10, px: 12, py: 16, align: "CENTER", w: 136 });
      round(cellFrame, "lg");
      fill(cellFrame, "surface/paper");
      cellFrame.appendChild(c);
      cellFrame.appendChild(await text(name, "path", "text/caption", "Name"));
      cellFrame.layoutSizingVertical = "HUG";
      grid.appendChild(cellFrame);
      ADDED.nodes.push(cellFrame);
    } else {
      page.appendChild(c);
      ADDED.nodes.push(c);
    }
  }
  return missing.filter((n) => !before.has(n));
}

// A new page goes at the end of its group (before the next separator page).
function addPage(name, group) {
  const p = figma.createPage();
  ADDED.pages.push(p);
  p.name = name;
  const list = figma.root.children;
  const start = list.findIndex((x) => x.name === sep(group));
  let at = list.length - 1;
  if (start >= 0) {
    at = list.findIndex((x, i) => i > start && x.name.startsWith("——— "));
    if (at < 0) at = list.length - 1;
  }
  figma.root.insertChild(at, p);
  HOST.pages[name] = p;
  return p;
}

// Sections mode: start each column below the sections already in it.
function readColumns() {
  for (const page of [HOST.pages.Components, HOST.pages.Foundations]) {
    if (!page) continue;
    const cols = (HOST.columns[page.id] = {});
    for (const s of page.children) {
      if (s.type !== "SECTION") continue;
      const col = Math.round(s.x / COL_W);
      cols[col] = Math.max(cols[col] || 0, s.y + s.height + 120);
    }
  }
}

// The cover's facts say how many components and icons there are.
function refreshCover() {
  const page = HOST.pages.Cover;
  const cover = page && page.findOne((n) => n.type === "FRAME" && n.name === "Cover");
  const facts = cover && cover.findOne((n) => n.type === "FRAME" && n.name === "Facts");
  if (!facts || !SETS["Status pill"]) return;
  for (const pill of facts.children) {
    if (pill.type !== "INSTANCE") continue;
    const label = pill.findOne((n) => n.type === "TEXT");
    if (!label) continue;
    if (/components$/.test(label.characters)) props(SETS["Status pill"], pill, { Label: `${DOCS.length} components` });
    if (/icons$/.test(label.characters)) props(SETS["Status pill"], pill, { Label: `${Object.keys(IC).length} icons` });
  }
}

async function undoUpdate() {
  if (ADDED.pending) {
    const { page, before } = ADDED.pending;
    for (const n of [...page.children]) if (!before.has(n.id)) n.remove();
  }
  await figma.setCurrentPageAsync(figma.root.children[0]);
  for (const n of ADDED.nodes) if (!n.removed) n.remove();
  for (const p of ADDED.pages) if (!p.removed) p.remove();
  for (const s of ADDED.styles) s.remove();
  for (const [v, scopes] of ADDED.scopes) v.scopes = scopes;
}

async function update() {
  figma.notify("Updating the RN Creative design system…", { timeout: 8000 });
  const added = [];
  try {
    step("fonts");
    await pickFonts();
    await loadFonts();
    step("reading the file");
    await loadExisting();
    if (HOST.mode === "sections") readColumns();
    step("icons");
    const newIcons = await addMissingIcons();
    const have = existingDocs();
    for (const name of BUILD_ORDER) {
      if (have.has(name)) continue;
      step(`component: ${name}`);
      const entry = DOC[name];
      const page = HOST.mode === "pages" ? addPage(name, entry.group) : await goTo(name);
      if (figma.currentPage !== page) await figma.setCurrentPageAsync(page);
      beginStep(page);
      await entry.build(page);
      const doc = await componentDoc(entry);
      place(name, doc);
      endStep();
      added.push(name);
    }
    if (!have.has("Inbox preview")) {
      step("inbox preview");
      const page = HOST.mode === "pages" ? addPage("Inbox preview", "Patterns") : await goTo("Inbox preview");
      if (figma.currentPage !== page) await figma.setCurrentPageAsync(page);
      beginStep(page);
      place("Inbox preview", await buildInboxPreview());
      endStep();
      added.push("Inbox preview");
    }
    step("cover");
    refreshCover();

    if (!added.length && !newIcons.length && !ADDED.styles.length) {
      report("Already up to date", "This file has every component, icon and style the plugin knows. Nothing was changed.", false);
      return;
    }
    const first = added[0] && (HOST.mode === "pages" ? HOST.pages[added[0]] : hostOf(added[0]).page);
    if (first) {
      if (figma.currentPage !== first) await figma.setCurrentPageAsync(first);
      figma.viewport.scrollAndZoomIntoView(first.children.filter((n) => HOST.mode === "pages" || n.name === added[0]));
    }
    report("Design system updated",
      `Added ${added.length} ${HOST.mode === "pages" ? "page(s)" : "section(s)"}: ${added.join(", ") || "none"}.\n` +
      `Icons added: ${newIcons.join(", ") || "none"}. Text styles added: ${ADDED.styles.map((s) => s.name).join(", ") || "none"}.\n\n` +
      `Existing components and your edits were not changed. Close this window when you're done.`, false);
  } catch (error) {
    console.error(error);
    const message = error && error.message ? error.message : String(error);
    let undone = "What it added was removed; the rest of the file is as it was.";
    try { await undoUpdate(); } catch (e) { undone = "Removing what it added failed too (" + (e && e.message) + ")."; }
    report("Update stopped", `At step: ${STEP}\nError: ${message}\n\n${undone}\n\nCopy this message to Claude.`, true);
  }
}

async function main() {
  const firstPage = figma.root.children[0];
  await figma.setCurrentPageAsync(firstPage);
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  // A file this plugin built: add what is new instead of refusing.
  if (collections.some((c) => c.name === "Color · Light (Frost)")) return update();
  if (collections.length > 0 || figma.root.children.length > 1 || firstPage.children.length > 0) {
    report("This file isn't blank",
      "The plugin builds into a new, blank design file, so it never overwrites work. Create one (File → New design file), then run the plugin there.\n\n" +
      `This file has ${figma.root.children.length} page(s), ${firstPage.children.length} layer(s) on the first page and ${collections.length} variable collection(s).`, true);
    return;
  }

  figma.notify("Building the RN Creative design system…", { timeout: 8000 });
  try {
    step("fonts");
    await pickFonts();
    await loadFonts();
    step("variables");
    buildVariables();
    step("text styles");
    buildTextStyles();
    step("shadow styles");
    buildEffectStyles();
    step("pages");
    planPages(firstPage);

    step("icons");
    buildIcons(await goTo("Icons"));
    for (const name of BUILD_ORDER) {
      step(`component: ${name}`);
      const page = await goTo(name);
      await DOC[name].build(page);
      place(name, await componentDoc(DOC[name]));
    }

    const foundations = { Colour: colourDoc, Typography: typeDoc, "Spacing and radius": spacingDoc, Elevation: elevationDoc, Icons: iconsDoc };
    for (const [name, make] of Object.entries(foundations)) {
      step(`foundations: ${name}`);
      await goTo(name);
      place(name, await make());
    }
    step("dashboard preview");
    await goTo("Dashboard preview");
    place("Dashboard preview", await buildPreview());
    step("inbox preview");
    await goTo("Inbox preview");
    place("Inbox preview", await buildInboxPreview());
    step("getting started");
    await goTo("Getting started");
    place("Getting started", await gettingStartedDoc(HOST.mode));
    step("cover");
    await goTo("Cover");
    place("Cover", await buildCover());

    const landing = HOST.mode === "pages" ? HOST.pages.Cover : HOST.pages.Components;
    if (figma.currentPage !== landing) await figma.setCurrentPageAsync(landing);
    figma.viewport.scrollAndZoomIntoView(landing.children);

    const vars = SEMANTIC.length * 2 + Object.keys(PRIMITIVES).length + SPACING.length + RADII.length;
    const where = HOST.mode === "pages"
      ? `One page per component, grouped under separator pages, after Getting started and the Foundations pages. Open them from the page list at the top left.`
      : `This file allows 3 pages, so every component and foundation is a Section: Cover (with Getting started), Foundations and Components. You're on Components now; zoom out to see the columns.`;
    report("Design system built",
      `${DOCS.length} components, ${Object.keys(IC).length} icons, ${vars} variables, ${TEXT_STYLES.length} text styles and ${SHADOWS.length * 2} shadow styles.\n\n${where}\n\nClose this window when you're done.`, false);
  } catch (error) {
    console.error(error);
    const message = error && error.message ? error.message : String(error);
    let undone = "Everything it made was removed, so the file is blank again.";
    try { await undo(firstPage); } catch (e) { undone = "Undoing it failed too (" + (e && e.message) + "): delete the pages, variables and styles by hand before running it again."; }
    report("Build stopped", `At step: ${STEP}\nError: ${message}\n\n${undone}\n\nCopy this message to Claude.`, true);
  }
}

main();
