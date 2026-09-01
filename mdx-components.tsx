import type { MDXComponents } from "mdx/types";
import { Callout } from "./components/Callout";
import { Details } from "./components/Details";
import { Terminal } from "./components/Terminal";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { Callout, Details, Terminal, ...components };
}