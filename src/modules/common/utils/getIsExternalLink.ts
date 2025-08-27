/**
 * Returns `true` if the link is external.
 *
 * @param {string} link - Link to check.
 */
export function getIsExternalLink(link: string): boolean {
  return link.startsWith('http');
}
