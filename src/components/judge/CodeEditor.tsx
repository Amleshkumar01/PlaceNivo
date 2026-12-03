"use client";

import { useRef, type KeyboardEvent } from "react";

/** Lightweight code editor: a monospace textarea with tab-to-indent and line numbers. No heavy deps. */
export function CodeEditor({ value, onChange, ariaLabel }: { value: string; onChange: (v: string) => void; ariaLabel: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const lineCount = value.split("\n").length;

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    if (e.key === "Tab") {
      e.preventDefault();
      const { selectionStart: s, selectionEnd: end } = el;
      const next = value.slice(0, s) + "    " + value.slice(end);
      onChange(next);
      requestAnimationFrame(() => el.setSelectionRange(s + 4, s + 4));
    }
  };

  const syncScroll = () => {
    const nums = ref.current?.previousElementSibling as HTMLElement | null;
    if (nums && ref.current) nums.scrollTop = ref.current.scrollTop;
  };

  return (
    <div className="relative flex max-h-[28rem] min-h-[18rem] overflow-hidden rounded-xl border border-slate-700 bg-slate-900 font-mono text-sm">
      <div aria-hidden="true" className="select-none overflow-hidden py-3 pr-2 pl-3 text-right text-slate-600">
        {Array.from({ length: lineCount }, (_, i) => (
          <div key={i} className="leading-6">{i + 1}</div>
        ))}
      </div>
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onScroll={syncScroll}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label={ariaLabel}
        className="flex-1 resize-none overflow-auto bg-transparent py-3 pr-3 leading-6 text-slate-100 outline-none"
      />
    </div>
  );
}
