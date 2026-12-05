/**
 * Catppuccin theme config shared by the server layout (pre-paint script) and
 * the client theme picker. Color values live in `src/app/globals.css`.
 */

export const flavors = [
  { id: "latte", label: "Latte", dark: false },
  { id: "frappe", label: "Frappé", dark: true },
  { id: "macchiato", label: "Macchiato", dark: true },
  { id: "mocha", label: "Mocha", dark: true },
] as const;

export type Flavor = (typeof flavors)[number]["id"];

export const flavorIds = flavors.map((flavor) => flavor.id);

export const accents = [
  "rosewater",
  "flamingo",
  "pink",
  "mauve",
  "red",
  "maroon",
  "peach",
  "yellow",
  "green",
  "teal",
  "sky",
  "sapphire",
  "blue",
  "lavender",
] as const;

export type Accent = (typeof accents)[number];

export const DEFAULT_ACCENT: Accent = "teal";
export const ACCENT_STORAGE_KEY = "accent";

export function isAccent(value: unknown): value is Accent {
  return accents.includes(value as Accent);
}

export const DEFAULT_FLAVOR: Flavor = "macchiato";

/**
 * Maps a next-themes resolved theme to a flavor. "light"/"dark" may still be
 * saved from the old light/dark toggle and map to Latte/Mocha.
 */
export function toFlavor(theme: string | undefined): Flavor {
  if (theme === "light") return "latte";
  if (theme === "dark") return "mocha";
  return flavorIds.includes(theme as Flavor)
    ? (theme as Flavor)
    : DEFAULT_FLAVOR;
}

export function isDarkTheme(theme: string | undefined): boolean {
  return flavors.find((flavor) => flavor.id === toFlavor(theme))?.dark ?? true;
}

/** Runs before first paint so a saved accent never flashes the default. */
export const accentInitScript = `try{var a=localStorage.getItem(${JSON.stringify(
  ACCENT_STORAGE_KEY,
)});if(${JSON.stringify(accents)}.indexOf(a)>-1)document.documentElement.setAttribute("data-accent",a)}catch(e){}`;
