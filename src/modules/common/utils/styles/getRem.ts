// todo: use from theme settings
const BASE_FONT_SIZE = 16;

/**
 * Converts px to rem.
 *
 * @deprecated use `theme.typography.pxToRem(16)`
 *
 * @param fontSize  Font size in px.
 * @param base      Base font size in px.
 *
 * @example
 * getRem(16) // 1rem
 */
export const getRem = (fontSize: number, base = BASE_FONT_SIZE): string => {
  return `${fontSize / base}rem`;
};
