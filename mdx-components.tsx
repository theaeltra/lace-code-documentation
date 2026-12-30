import type { MDXComponents } from "mdx/types";

/** @next/mdx needs this file. The components depend on the language, so the page passes them in. */
export function useMDXComponents(): MDXComponents {
  return {};
}
