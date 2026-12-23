import { useRef } from "react";
import ChoiceGrid from "./ChoiceGrid";
import TextField from "./TextField";
import { MODELS } from "./options";

export default function StepModel({ form, update }) {
  const yearRef = useRef(null);

  const selectModel = (model) => {
    update({ model });
    yearRef.current?.focus();
  };

  return (
    <div>
      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
        Which Mercedes are we working on?
      </h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
        Model and year determine the service interval and the parts we quote.
      </p>

      <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_180px]">
        <div>
          <p className="eyebrow">Model</p>
          <ChoiceGrid
            options={MODELS}
            value={form.model}
            onChange={selectModel}
            className="mt-2 grid-cols-1"
          />
        </div>

        <div>
          <label htmlFor="model-year" className="eyebrow block">
            Year
          </label>
          <TextField
            id="model-year"
            inputRef={yearRef}
            value={form.year}
            onChange={(year) => update({ year })}
            digits
            maxLength={4}
            className="mt-2"
          />
          <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
            Parts and fluids change by model year.
          </p>

          <label htmlFor="model-mileage" className="eyebrow mt-5 block">
            Mileage
          </label>
          <TextField
            id="model-mileage"
            value={form.mileage}
            onChange={(mileage) => update({ mileage })}
            digits
            maxLength={7}
            className="mt-2"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="model-vin" className="eyebrow block">
          VIN (if available)
        </label>
        <TextField
          id="model-vin"
          value={form.vin}
          onChange={(vin) => update({ vin })}
          uppercase
          maxLength={17}
          placeholder="17 characters, on the windshield or door jamb"
          className="mt-2 font-mono uppercase tracking-[0.08em]"
        />
      </div>
    </div>
  );
}