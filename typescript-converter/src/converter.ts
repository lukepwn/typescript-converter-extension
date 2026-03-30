import { transform } from "sucrase";

export function tsToJs(tsCode: string): string {
  try {
    return transform(tsCode, {
      transforms: ["typescript"],
    }).code;
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : String(e);
    return `// Error: ${errorMessage}`;
  }
}
