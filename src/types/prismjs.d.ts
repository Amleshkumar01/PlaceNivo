// @types/prismjs doesn't type the per-component subpaths we import.
declare module "prismjs/components/prism-core" {
  export const languages: Record<string, unknown>;
  export function highlight(code: string, grammar: unknown, language: string): string;
}
declare module "prismjs/components/prism-clike";
declare module "prismjs/components/prism-c";
declare module "prismjs/components/prism-cpp";
declare module "prismjs/components/prism-python";
declare module "prismjs/components/prism-java";
