/**
 * Resolve a public-folder asset path against Vite's configured base.
 * Required for GitHub Pages deployment under a subpath (e.g. /resilia-3d/).
 */
export const asset = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
