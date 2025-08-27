export const and = (...expressions: string[]): string =>
  `AND(${expressions.join(', ')})`;
