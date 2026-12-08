/**
 * Editorial emphasis convention for headings stored in src/data/
 * (and later in the CMS): wrap words in single asterisks to render them
 * as the italic bronze phrase.
 *
 *   "Technology should feel *effortless.*"
 */

export type TextSegment = { text: string; emphasis: boolean };

/** Splits a string into plain and *emphasised* segments. */
export function parseEmphasis(input: string): TextSegment[] {
  return input
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.length > 2 && part.startsWith("*") && part.endsWith("*")
        ? { text: part.slice(1, -1), emphasis: true }
        : { text: part, emphasis: false },
    );
}

/** Removes emphasis markers, for metadata, aria labels and other plain-text uses. */
export function plainText(input: string): string {
  return input.replace(/\*([^*]+)\*/g, "$1");
}
