import { buildCalendar, level } from "@/lib/streak";

const colors = ["bg-slate-100", "bg-emerald-200", "bg-emerald-400", "bg-emerald-600", "bg-emerald-800"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dateLabel = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** GitHub-style contribution grid for the last 53 weeks. Server-rendered, no JS. */
export function ActivityHeatmap({ counts, today }: { counts: Map<string, number>; today: string }) {
  const weeks = buildCalendar(counts, today);
  const total = weeks.flat().reduce((s, c) => s + (c.future ? 0 : c.count), 0);

  return (
    <div>
      <p className="text-sm text-slate-600">
        <strong className="text-brand-900">{total}</strong> practice {total === 1 ? "activity" : "activities"} in the last year
      </p>
      <div className="mt-3 overflow-x-auto pb-2">
        <div className="inline-flex flex-col gap-1">
          <div className="flex gap-[3px] pl-8 text-[10px] text-slate-500" aria-hidden="true">
            {weeks.map((week, i) => {
              const first = week[0].key;
              const showMonth = first.slice(8) <= "07" && (i === 0 || weeks[i - 1][0].key.slice(5, 7) !== first.slice(5, 7));
              return (
                <span key={first} className="w-[11px] overflow-visible whitespace-nowrap">
                  {showMonth ? months[Number(first.slice(5, 7)) - 1] : ""}
                </span>
              );
            })}
          </div>
          <div className="flex gap-[3px]">
            <div className="flex w-7 flex-col gap-[3px] text-[10px] leading-[11px] text-slate-500" aria-hidden="true">
              {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => <span key={i} className="h-[11px]">{d}</span>)}
            </div>
            {weeks.map((week) => (
              <div key={week[0].key} className="flex flex-col gap-[3px]">
                {week.map((cell) => {
                  const label = `${cell.count} ${cell.count === 1 ? "activity" : "activities"} on ${dateLabel.format(new Date(`${cell.key}T00:00:00Z`))}`;
                  return (
                    <span
                      key={cell.key}
                      title={cell.future ? undefined : label}
                      className={`h-[11px] w-[11px] rounded-[3px] ${cell.future ? "bg-transparent" : colors[level(cell.count)]} ${cell.key === today ? "ring-1 ring-brand-600 ring-offset-1" : ""}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-end gap-1 text-xs text-slate-500" aria-hidden="true">
        Less {colors.map((c) => <span key={c} className={`h-[11px] w-[11px] rounded-[3px] ${c}`} />)} More
      </div>
    </div>
  );
}
