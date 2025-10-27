"use client";

import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  type MutableRefObject,
} from "react";
import CodeMirror, { ReactCodeMirrorRef } from "@uiw/react-codemirror";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { languages } from "@codemirror/language-data";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView } from "@codemirror/view";

export type CodeEditorHandle = {
  /** Devuelve el elemento que scrollea (para sincronizar) */
  getScrollElement: () => HTMLElement | null;
};

type Props = {
  value: string;
  onChange: (next: string) => void;
  className?: string;
  /** Alto del editor (default 100%) */
  height?: string;
};

const CodeEditor = forwardRef<CodeEditorHandle, Props>(
  ({ value, onChange, className, height = "100%" }, ref) => {
    const viewRef = useRef<ReactCodeMirrorRef>(null);

    useImperativeHandle(ref, () => ({
      getScrollElement: () => viewRef.current?.view?.scrollDOM ?? null,
    }));

    return (
      <CodeMirror
        ref={viewRef}
        value={value}
        onChange={onChange}
        className={className}
        height={height}
        theme={oneDark}
        /** basicSetup nos da lineNumbers, highlightActiveLine, autocompletion, etc */
        basicSetup={{
          lineNumbers: true,
          highlightActiveLine: true,
          autocompletion: true,
          foldGutter: false,
          rectangularSelection: true,
        }}
        /** Extras: markdown + wrap de líneas */
        extensions={[
          markdown({ base: markdownLanguage, codeLanguages: languages }),
          EditorView.lineWrapping,
        ]}
      />
    );
  }
);

CodeEditor.displayName = "CodeEditor";
export default CodeEditor;
