import { EditorView, basicSetup } from "codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { tsToJs } from "./converter";

// 1. Initialize the Input Editor (TypeScript)
const inputEditor = new EditorView({
  doc: "// Paste your TypeScript here...\nconst x: number = 10;",
  extensions: [basicSetup, javascript({ typescript: true })],
  parent: document.querySelector("#editor-input")!,
});

// 2. Initialize the Output Editor (JavaScript - Read Only)
const outputEditor = new EditorView({
  doc: "// Resulting JavaScript will appear here",
  extensions: [
    basicSetup,
    javascript(),
    EditorView.editable.of(false), // User shouldn't edit the result
  ],
  parent: document.querySelector("#editor-output")!,
});

// 3. The Conversion Logic
document.querySelector("#convert-btn")!.addEventListener("click", () => {
  // Get content from CodeMirror
  const tsCode = inputEditor.state.doc.toString();

  // Run the conversion
  const jsResult = tsToJs(tsCode);

  // Update the Output Editor
  outputEditor.dispatch({
    changes: {
      from: 0,
      to: outputEditor.state.doc.length,
      insert: jsResult,
    },
  });
});

const copyBtn = document.getElementById("copy-btn")!;

copyBtn.addEventListener("click", () => {
  const text = outputEditor.state.doc.toString();

  navigator.clipboard.writeText(text).then(() => {
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1200);
  });
});
