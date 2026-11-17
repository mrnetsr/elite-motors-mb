import ChoiceGrid from "./ChoiceGrid";
import { MODELS } from "./options";

export default function StepModel({ value, onChange }) {
  return (
    <div>
      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
        Which Mercedes are we working on?
      </h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
        Model and year determine the service interval and the parts we quote.
      </p>
      <ChoiceGrid
        options={MODELS}
        value={value}
        onChange={onChange}
        className="mt-5 grid-cols-2 sm:grid-cols-3"
      />
    </div>
  );
}