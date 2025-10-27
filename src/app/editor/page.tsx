"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import CodeEditor, { CodeEditorHandle } from "@/components/CodeEditor";

// Markmap (sin SSR)
const MarkmapView = dynamic(() => import("@/components/MarkmapView"), {
  ssr: false,
});

const SAMPLE = `# Markdown syntax guide

## Headers

# This is a Heading h1
## This is a Heading h2
###### This is a Heading h6

## Emphasis

*This text will be italic*  
_This will also be italic_

**This text will be bold**  
__This will also be bold__

_You **can** combine them_

## Lists

### Unordered

* Item 1
* Item 2
* Item 2a
* Item 2b
    * Item 3a
    * Item 3b

### Ordered

1. Item 1
2. Item 2
3. Item 3
    1. Item 3a
    2. Item 3b

## Blockquotes

> Markdown is a lightweight markup language with plain-text-formatting syntax, created in 2004 by John Gruber with Aaron Swartz.
>
>> Markdown is often used to format readme files, for writing messages in online discussion forums, and to create rich text using a plain text editor.

## Tables

| Left columns  | Right columns |
| ------------- |:-------------:|
| left foo      | right foo     |
| left bar      | right bar     |
| left baz      | right baz     |

## Blocks of code

### Code
\`\`\`js
console.log("hello");
\`\`\`
`;

const LS_KEY = "mdtool:doc";
const load = () =>
  typeof window === "undefined" ? "" : localStorage.getItem(LS_KEY) ?? "";
const save = (v: string) => {
  if (typeof window !== "undefined") localStorage.setItem(LS_KEY, v);
};

export default function EditorPage() {
  // Estado texto
  const [text, setText] = useState<string>(() => load() || SAMPLE);
  useEffect(() => {
    const id = setTimeout(() => save(text), 250);
    return () => clearTimeout(id);
  }, [text]);

  // Tabs y sync
  const [tab, setTab] = useState<"preview" | "map">("preview");
  const [sync, setSync] = useState(true);

  // Refs para sincronizar scroll
  const codeRef = useRef<CodeEditorHandle | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);
  const syncing = useRef(false);

  // líneas para la columna de números (si las necesitás aparte)
  const lines = useMemo(() => text.split("\n").length, [text]);

  // ===== Scroll Sync (CodeMirror <-> Right panel) =====
  useEffect(() => {
    const leftScroll = codeRef.current?.getScrollElement();
    const rightScroll = rightRef.current;
    if (!leftScroll || !rightScroll) return;

    const onLeft = () => {
      if (!sync || syncing.current) return;
      syncing.current = true;
      const ratio =
        leftScroll.scrollTop /
        Math.max(1, leftScroll.scrollHeight - leftScroll.clientHeight);
      rightScroll.scrollTop =
        ratio * (rightScroll.scrollHeight - rightScroll.clientHeight);
      requestAnimationFrame(() => (syncing.current = false));
    };

    const onRight = () => {
      if (!sync || syncing.current) return;
      syncing.current = true;
      const ratio =
        rightScroll.scrollTop /
        Math.max(1, rightScroll.scrollHeight - rightScroll.clientHeight);
      leftScroll.scrollTop =
        ratio * (leftScroll.scrollHeight - leftScroll.clientHeight);
      requestAnimationFrame(() => (syncing.current = false));
    };

    leftScroll.addEventListener("scroll", onLeft, { passive: true });
    rightScroll.addEventListener("scroll", onRight, { passive: true });

    return () => {
      leftScroll.removeEventListener("scroll", onLeft);
      rightScroll.removeEventListener("scroll", onRight);
    };
  }, [sync, tab, text]);

  /**
   * Alturas:
   * - Navbar global (layout): h-14 = 3.5rem
   * - Toolbar local (esta página): h-12 = 3rem
   * - Ajuste extra: 2px (bordes)
   */
  const chromeVars: CSSProperties = {
    // definimos una CSS var para usar en el calc de los paneles
    ["--chrome-h" as any]: "calc(3.5rem + 3rem + 2px)",
  };
  const paneHeight: CSSProperties = {
    height: "calc(100dvh - var(--chrome-h))",
  };

  return (
    // overflow-hidden = NO scroll global. Scrollean solo los paneles.
    <main className="bg-slate-950 text-slate-200 flex flex-col overflow-hidden">
      {/* Toolbar superior */}
      <div className="sticky top-0 z-20 border-b border-slate-800 bg-slate-900/70 backdrop-blur px-4 h-12 flex items-center gap-3">
        <strong className="mr-2">Markdown Live Preview</strong>

        <div className="inline-flex rounded-xl p-1 bg-slate-800 border border-slate-700">
          <button
            onClick={() => setTab("preview")}
            className={`px-4 py-1.5 rounded-lg text-sm ${
              tab === "preview" ? "bg-indigo-600 text-white" : "hover:text-white"
            }`}
          >
            Preview
          </button>
          <button
            onClick={() => setTab("map")}
            className={`px-4 py-1.5 rounded-lg text-sm ${
              tab === "map" ? "bg-indigo-600 text-white" : "hover:text-white"
            }`}
          >
            Mapa mental
          </button>
        </div>

        <div className="ml-auto flex gap-2 text-sm">
          <button
            onClick={() => setText(SAMPLE)}
            className="px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700"
          >
            Reset
          </button>
          <button
            onClick={() => navigator.clipboard.writeText(text)}
            className="px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700"
          >
            Copy
          </button>
          <label className="px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 cursor-pointer">
            <input
              type="checkbox"
              className="mr-2 align-middle"
              checked={sync}
              onChange={(e) => setSync(e.target.checked)}
            />
            Sync scroll
          </label>
        </div>
      </div>

      {/* Paneles izquierda / derecha */}
      <section
        className="grid grid-cols-1 md:grid-cols-2 min-h-0"
        style={{ ...chromeVars, ...paneHeight }}
      >
        {/* LEFT: CodeMirror */}
        <div className="border-r border-slate-800" style={paneHeight}>
          <CodeEditor
            ref={codeRef}
            value={text}
            onChange={setText}
            className="h-full"
            height="100%"
          />
        </div>

        {/* RIGHT: Preview / Markmap (tiene su propio scroll) */}
        <div className="bg-slate-900" style={paneHeight}>
          <div ref={rightRef} className="h-full overflow-auto p-6">
            {tab === "preview" ? (
              <article className="prose prose-invert max-w-none">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  rehypePlugins={[rehypeHighlight]}
                >
                  {text}
                </ReactMarkdown>
              </article>
            ) : (<div className="mm-dark">
              <MarkmapView markdown={text} />
               </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
