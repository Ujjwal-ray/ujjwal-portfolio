import { useEffect, useRef } from "react";
import { cn } from "../../lib/utils.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LEVELS = ["bg-white/[0.06]", "bg-volt/30", "bg-volt/55", "bg-volt/80", "bg-volt-soft"];

const parse = (iso) => new Date(`${iso}T00:00:00`);

/** Split a list of days into week columns that start on Sunday, like GitHub's graph. */
function toWeeks(days) {
  const weeks = [];
  let week = Array(parse(days[0].date).getDay()).fill(null);
  days.forEach((day) => {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  });
  if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);
  return weeks;
}

function monthLabels(weeks) {
  const labels = weeks.map((week, i) => {
    const first = week.find(Boolean);
    const prev = i > 0 ? weeks[i - 1].find(Boolean) : null;
    if (!first) return "";
    const month = parse(first.date).getMonth();
    return !prev || parse(prev.date).getMonth() !== month ? MONTHS[month] : "";
  });
  // don't squash the first label against the second one
  if (labels.slice(1, 3).some(Boolean)) labels[0] = "";
  return labels;
}

export function totalContributions(calendar) {
  if (!calendar?.contributions?.length) return 0;
  return calendar.total?.lastYear ?? calendar.contributions.reduce((sum, d) => sum + d.count, 0);
}

/** Active days, longest and current streak, and the busiest day. */
export function calendarStats(calendar) {
  const days = calendar?.contributions ?? [];
  let longest = 0;
  let run = 0;
  let best = null;
  days.forEach((d) => {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
    if (d.count > 0 && (!best || d.count > best.count)) best = d;
  });

  // today may simply not have commits *yet*, so a streak can end yesterday
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i -= 1;
  let current = 0;
  while (i >= 0 && days[i].count > 0) {
    current += 1;
    i -= 1;
  }

  return {
    activeDays: days.filter((d) => d.count > 0).length,
    longest,
    current,
    best: best
      ? `${best.count} on ${parse(best.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
      : "–",
  };
}

export default function ContributionCalendar({ calendar }) {
  const scrollRef = useRef(null);
  const days = calendar?.contributions ?? [];

  // on narrow screens the graph scrolls sideways: start at the newest weeks
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [days.length]);

  if (!days.length) return null;

  const weeks = toWeeks(days);
  const labels = monthLabels(weeks);
  const total = totalContributions(calendar);

  return (
    <div>
      <div ref={scrollRef} className="overflow-x-auto pb-2 [scrollbar-width:thin]">
        <div
          role="img"
          aria-label={`${total} contributions in the last year`}
          className="grid w-max grid-flow-col gap-[3px]"
          style={{ gridTemplateRows: "16px repeat(7, 11px)", gridAutoColumns: "11px" }}
        >
          {weeks.map((week, w) => [
            <span key={`m${w}`} className="relative font-mono text-[10px] leading-none text-faint">
              <span className="absolute left-0 top-0 whitespace-nowrap">{labels[w]}</span>
            </span>,
            ...week.map((day, d) =>
              day ? (
                <span
                  key={day.date}
                  title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${parse(day.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`}
                  className={cn("size-[11px] rounded-[3px]", LEVELS[day.level] ?? LEVELS[0])}
                />
              ) : (
                <span key={`e${w}-${d}`} />
              ),
            ),
          ])}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[10px] text-faint" aria-hidden="true">
        Less
        {LEVELS.map((c) => (
          <span key={c} className={cn("size-[11px] rounded-[3px]", c)} />
        ))}
        More
      </div>
    </div>
  );
}
