import ChoiceGrid from "./ChoiceGrid";
import { SERVICES } from "./options";

export default function StepService({ value, onChange }) {
  const extra = value.filter((item) => !SERVICES.includes(item));
  const options = [...extra, ...SERVICES];

  return (
    <div>
      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
        What do you need done?
      </h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
        Select everything that applies. Not sure yet? Pick the closest match and we will sort out
        the details with you.
      </p>
      <ChoiceGrid
        multiple
        options={options}
        value={value}
        onChange={onChange}
        className="mt-5 grid-cols-1 sm:grid-cols-2"
      />
    </div>
  );
}