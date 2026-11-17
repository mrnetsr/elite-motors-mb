import { cn } from "@/lib/utils";

export default function ChoiceGrid({ options, value, onChange, className }) {
  return (
    <div className={cn("grid gap-2", className)}>
      {options.map((option) => {
        const item = typeof option === "string" ? { label: option } : option;
        const selected = value === item.label;
        return (
          <button
            key={item.label}
            type="button"
            onClick={() => onChange(item.label)}
            aria-pressed={selected}
            className={cn(
              "rounded-lg border px-3.5 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
              selected
                ? "border-primary/70 bg-primary/[0.14] text-white"
                : "border-white/10 bg-white/[0.02] text-white/75 hover:border-white/25 hover:text-white"
            )}
          >
            <span className="block text-[13px] font-medium">{item.label}</span>
            {item.sub && <span className="mt-0.5 block text-[11px] text-white/45">{item.sub}</span>}
          </button>
        );
      })}
    </div>
  );
}