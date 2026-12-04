"use client";

import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs/components/prism-core";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-python";
import "prismjs/components/prism-java";
import "./editor-theme.css";
import type { JudgeLang } from "@/data/dsaJudge";

const grammar: Record<JudgeLang, { lang: string; grammar: unknown }> = {
  python: { lang: "python", grammar: languages.python },
  java: { lang: "java", grammar: languages.java },
  cpp: { lang: "cpp", grammar: languages.cpp },
};

/** Syntax-highlighted code editor (dark theme) with tab-to-indent and line numbers. */
export function CodeEditor({
  value,
  onChange,
  language,
  ariaLabel,
}: {
  value: string;
  onChange: (v: string) => void;
  language: JudgeLang;
  ariaLabel: string;
}) {
  const g = grammar[language];
  const lineCount = Math.max(value.split("\n").length, 1);

  return (
    <div className="pn-editor flex max-h-[30rem] min-h-[20rem] overflow-auto rounded-xl border border-slate-700 bg-[#0f172a] text-[13px]">
      <div aria-hidden="true" className="select-none py-4 pr-3 pl-4 text-right font-mono leading-[1.5rem] text-slate-600">
        {Array.from({ length: lineCount }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <Editor
        value={value}
        onValueChange={onChange}
        highlight={(code) => highlight(code, g.grammar as never, g.lang)}
        padding={16}
        tabSize={4}
        insertSpaces
        textareaId="pn-code-input"
        textareaClassName="pn-editor-textarea"
        aria-label={ariaLabel}
        className="min-w-full flex-1 font-mono leading-[1.5rem] text-slate-100 outline-none"
        style={{ fontFamily: "var(--font-geist-mono, ui-monospace, SFMono-Regular, Menlo, monospace)" }}
      />
    </div>
  );
}
