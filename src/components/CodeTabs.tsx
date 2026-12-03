"use client";

import { useId, useState } from "react";

export function CodeTabs({ tabs }: { tabs: { label: string; code: string }[] }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tabs[active].code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl bg-brand-900 ring-1 ring-brand-800">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-2">
        <div role="tablist" aria-label="Language" className="flex">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-panel-${i}`}
              onClick={() => setActive(i)}
              className={`min-h-11 px-4 text-sm font-semibold transition ${i === active ? "border-b-2 border-accent-500 text-white" : "text-brand-200 hover:text-white"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={copy} className="min-h-11 px-3 text-xs font-semibold text-brand-200 hover:text-white">
          {copied ? "Copied" : "Copy code"}
        </button>
      </div>
      {tabs.map((t, i) => (
        <div key={t.label} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={i !== active}>
          <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed text-brand-50">
            <code>{t.code}</code>
          </pre>
        </div>
      ))}
    </div>
  );
}
