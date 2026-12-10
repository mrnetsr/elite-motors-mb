import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { inputClass } from "./options";
import { formatDate, fromIso, isPast, isUnavailable, isWeekend, parseInputDate, toIso } from "./dates";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function monthStart(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export default function DatePicker({ id, value, minDate, onChange }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(formatDate(value));
  const [viewMonth, setViewMonth] = useState(() => monthStart(fromIso(value) || new Date()));

  // Keep whatever the visitor typed. Only reformat when the date comes from the calendar.
  const typedIso = useRef(null);

  useEffect(() => {
    if (typedIso.current === value) return;
    typedIso.current = null;
    setText(formatDate(value));
    const date = fromIso(value);
    if (date) setViewMonth(monthStart(date));
  }, [value]);

  const invalid = Boolean(value) && isUnavailable(value, minDate);
  const selected = fromIso(value);
  const minMonth = minDate ? monthStart(fromIso(minDate) || new Date()) : null;
  const canGoBack = minMonth ? viewMonth > minMonth : true;

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const startPad = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [
    ...Array.from({ length: startPad }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => new Date(year, month, index + 1)),
  ];

  const pick = (date) => {
    typedIso.current = null;
    onChange(toIso(date));
    setOpen(false);
  };

  return (
    <div className="mt-2 flex max-w-xs items-center gap-2">
      <input
        id={id}
        type="text"
        inputMode="numeric"
        placeholder="MM/DD/YYYY"
        value={text}
        onChange={(event) => {
          const next = event.target.value;
          const iso = parseInputDate(next);
          typedIso.current = iso;
          setText(next);
          onChange(iso);
        }}
        aria-invalid={invalid || undefined}
        className={cn(
          inputClass,
          invalid && "border-destructive/60 bg-destructive/[0.06] text-destructive focus:border-destructive focus:ring-destructive/30"
        )}
      />

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            aria-label="Open calendar"
            className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-lg border border-border bg-card text-primary transition-colors hover:border-primary/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-[286px] p-3">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setViewMonth(new Date(year, month - 1, 1))}
              disabled={!canGoBack}
              aria-label="Previous month"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
              {MONTH_NAMES[month]} {year}
            </p>
            <button
              type="button"
              onClick={() => setViewMonth(new Date(year, month + 1, 1))}
              aria-label="Next month"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-2 grid grid-cols-7 gap-0.5">
            {WEEKDAYS.map((day, index) => (
              <span
                key={`${day}-${index}`}
                className="py-1 text-center font-mono text-[10px] uppercase text-muted-foreground"
              >
                {day}
              </span>
            ))}
            {cells.map((date, index) => {
              if (!date) return <span key={`pad-${index}`} />;
              const iso = toIso(date);
              const closed = isWeekend(iso) || isPast(iso, minDate);
              const isSelected = selected ? iso === value : false;
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={closed}
                  onClick={() => pick(date)}
                  aria-current={isSelected ? "date" : undefined}
                  className={cn(
                    "h-8 rounded-md text-[12.5px] transition-colors",
                    closed && "cursor-not-allowed text-muted-foreground/35",
                    !closed && !isSelected && "text-foreground hover:bg-secondary",
                    isSelected && !closed && "bg-primary font-semibold text-primary-foreground",
                    isSelected && closed && "bg-destructive/10 font-semibold text-destructive"
                  )}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          <p className="mt-2 border-t border-border pt-2 text-[11px] leading-relaxed text-muted-foreground">
            Closed Saturdays and Sundays. Past dates are unavailable.
          </p>
        </PopoverContent>
      </Popover>
    </div>
  );
}