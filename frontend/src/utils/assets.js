/**
 * Resolves an asset path to work both locally and under subpaths (like GitHub Pages).
 * @param {string} path - The relative asset path (e.g. 'images/Tirth 2.jpg' or '/images/Tirth 2.jpg')
 * @returns {string} - The resolved asset URL
 */
export function getAssetUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? `${base}${cleanPath}` : `${base}/${cleanPath}`;
}
