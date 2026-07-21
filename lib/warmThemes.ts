/* ============================================================================
   Color + font presets for the WARM variant.
   These are applied at runtime by overriding CSS variables on the page root,
   so switching is instant and affects every warm-* utility + font-serif /
   font-rounded class. Pick your favourite combo, then tell me and we'll bake
   it in as the default.
============================================================================ */

export type WarmPalette = {
  name: string;
  // swatch shown in the picker
  swatch: string;
  vars: {
    "--color-warm-bg": string;
    "--color-warm-ink": string;
    "--color-warm-clay": string; // primary accent
    "--color-warm-sand": string; // soft surface
    "--color-warm-moss": string; // secondary accent
  };
};

export const warmPalettes: WarmPalette[] = [
  {
    name: "Clay",
    swatch: "#c1654a",
    vars: {
      "--color-warm-bg": "#faf4ec",
      "--color-warm-ink": "#2c2420",
      "--color-warm-clay": "#c1654a",
      "--color-warm-sand": "#e9dccb",
      "--color-warm-moss": "#6b7a5a",
    },
  },
  {
    name: "Olive",
    swatch: "#7a8450",
    vars: {
      "--color-warm-bg": "#f4f2e7",
      "--color-warm-ink": "#2f3325",
      "--color-warm-clay": "#7a8450",
      "--color-warm-sand": "#e3e1cf",
      "--color-warm-moss": "#b07b4f",
    },
  },
  {
    name: "Berry",
    swatch: "#9c4668",
    vars: {
      "--color-warm-bg": "#faf1ee",
      "--color-warm-ink": "#2e2230",
      "--color-warm-clay": "#9c4668",
      "--color-warm-sand": "#ecd9d2",
      "--color-warm-moss": "#7d6a8a",
    },
  },
  {
    name: "Teal",
    swatch: "#2f7d6b",
    vars: {
      "--color-warm-bg": "#eff4f2",
      "--color-warm-ink": "#1f2b2a",
      "--color-warm-clay": "#2f7d6b",
      "--color-warm-sand": "#d8e2dd",
      "--color-warm-moss": "#c98a3f",
    },
  },
  {
    name: "Sky",
    swatch: "#3f7cb8",
    vars: {
      "--color-warm-bg": "#eef3f9",
      "--color-warm-ink": "#23303d",
      "--color-warm-clay": "#3f7cb8",
      "--color-warm-sand": "#dce7f3",
      "--color-warm-moss": "#e0915f",
    },
  },
  {
    name: "Dusk",
    swatch: "#b5654a",
    vars: {
      "--color-warm-bg": "#1f1b1a",
      "--color-warm-ink": "#f3e9e0",
      "--color-warm-clay": "#e08a5f",
      "--color-warm-sand": "#332b28",
      "--color-warm-moss": "#caa87f",
    },
  },
];

export type WarmFontPair = {
  name: string;
  // CSS values that override --font-serif (headings) and --font-rounded (body)
  serif: string;
  body: string;
  // preview style for the picker label
  previewFontVar: string;
};

export const warmFontPairs: WarmFontPair[] = [
  {
    name: "Fraunces · DM Sans",
    serif: "var(--font-fraunces)",
    body: "var(--font-dmsans)",
    previewFontVar: "var(--font-fraunces)",
  },
  {
    name: "Lora · Nunito",
    serif: "var(--font-lora)",
    body: "var(--font-nunito)",
    previewFontVar: "var(--font-lora)",
  },
  {
    name: "Playfair · Karla",
    serif: "var(--font-playfair)",
    body: "var(--font-karla)",
    previewFontVar: "var(--font-playfair)",
  },
];
