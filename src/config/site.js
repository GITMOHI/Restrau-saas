/**
 * Global site branding — change `name` (and optional fields) here; the UI updates everywhere.
 * Build output (index.html title/meta) reads this file via Vite (see vite.config.js).
 */
export const site = {
  /** Restaurant / brand name (header, hero, footer, copyright, SEO title prefix) */
  name: 'Inspiration Kitchens',

  /** Hero eyebrow line */
  heroKicker: 'Award-caliber cuisine',

  /** Hero paragraph under the name */
  heroTagline:
    'Contemporary tasting menus in an intimate setting — precision, restraint, and warmth in every course.',

  /** Browser tab: appears after the name, e.g. "Name — Contemporary Fine Dining" */
  titleSuffix: 'Contemporary Fine Dining',

  /**
   * Meta description (name is prepended automatically with " — ").
   * Keep this sentence fragment-style after the dash.
   */
  metaDescription:
    'contemporary tasting menus in an intimate Michelin-level setting. Reserve your table.',

  /** localStorage key for theme (keep stable when renaming so guests keep light/dark preference) */
  themeStorageKey: 'restaurant-app-theme',
}

export function siteDocumentTitle() {
  return `${site.name} — ${site.titleSuffix}`
}

export function siteMetaDescription() {
  return `${site.name} — ${site.metaDescription}`
}
