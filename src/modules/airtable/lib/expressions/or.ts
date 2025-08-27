export const or = (...expressions: string[]): string =>
  `OR(${expressions.join(', ')})`;
