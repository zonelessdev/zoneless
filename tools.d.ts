/**
 * What the generator scripts use of Prettier 2, which ships no types of its
 * own. Take this out when Prettier is version 3 or later.
 */
declare module 'prettier' {
  export function format(
    source: string,
    options?: { parser?: string; singleQuote?: boolean }
  ): string;
}
