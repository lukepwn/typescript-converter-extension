🟦 1. sucrase
Purpose: Fast TypeScript → JavaScript transformer
Why you need it:  
If you're building a browser extension or a live code editor, Sucrase lets you:

Transform TypeScript instantly

Avoid the slower TypeScript compiler

Run TS code in the browser quickly

🟩 2. codemirror
Purpose: The core CodeMirror 6 editor
Why you need it:  
This is the actual text editor component that appears on your page. It provides:

The editor UI

Cursor handling

Selections

Themes

Extensions

Without this, you have no editor — just a blank div.

🟨 3. @codemirror/lang-javascript
Purpose: JavaScript + TypeScript syntax highlighting & parsing
Why you need it:  
This package gives CodeMirror the ability to understand:

JavaScript

TypeScript

JSX

TSX

It includes:

Syntax highlighting

Auto-indentation

Code folding

Language-aware editing

🟥 4. @crxjs/vite-plugin
Purpose: Build Chrome/Firefox extensions using Vite
Why you need it:  
This plugin makes Vite understand browser extension structure:

Manifest v3

Background scripts

Content scripts

HMR for extension pages

Automatic manifest generation

Without this plugin, Vite cannot build a browser extension correctly.
