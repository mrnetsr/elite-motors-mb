import { cn } from "@/lib/utils";

export default function ChoiceGrid({ options, value, onChange, className, multiple = false }) {
  const selectedValues = multiple ? value || [] : null;
  const isSelected = (label) =>
    multiple ? selectedValues.includes(label) : value === label;

  const toggle = (label) => {
    if (!multiple) {
      onChange(label);
      return;
    }
    onChange(
      selectedValues.includes(label)
        ? selectedValues.filter((item) => item !== label)
        : [...selectedValues, label]
    );
  };

  return (
    <div className={cn("grid gap-2", className)}>
      {options.map((option) => {
        const item = typeof option === "string" ? { label: option } : option;
        const selected = isSelected(item.label);
        return (
          <button
            key={item.label}
            type="button"
            onClick={() => toggle(item.label)}
            aria-pressed={selected}
            className={cn(
              "rounded-lg border px-3.5 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              selected
                ? "border-primary bg-primary/[0.08] text-foreground"
                : "border-border bg-card text-foreground/80 hover:border-primary/50 hover:text-foreground"
            )}
          >
            <span className="block text-[13px] font-medium">{item.label}</span>
            {item.sub && <span className="mt-0.5 block text-[11px] text-muted-foreground">{item.sub}</span>}
          </button>
        );
      })}
    </div>
  );
}