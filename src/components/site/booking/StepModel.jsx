import ChoiceGrid from "./ChoiceGrid";
import { MODELS, inputClass } from "./options";

const digitsOnly = (value, maxLength) => value.replace(/\D/g, "").slice(0, maxLength);

export default function StepModel({ form, update }) {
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
            onChange={(model) => update({ model })}
            className="mt-2 grid-cols-1"
          />
        </div>

        <div>
          <label htmlFor="model-year" className="eyebrow block">
            Year
          </label>
          <input
            id="model-year"
            name="model-year"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            placeholder="2019"
            value={form.year}
            onChange={(event) => update({ year: digitsOnly(event.target.value, 4) })}
            className={`${inputClass} mt-2`}
          />
          <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
            Parts and fluids change by model year.
          </p>

          <label htmlFor="model-mileage" className="eyebrow mt-5 block">
            Mileage
          </label>
          <input
            id="model-mileage"
            name="model-mileage"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={7}
            placeholder="68400"
            value={form.mileage}
            onChange={(event) => update({ mileage: digitsOnly(event.target.value, 7) })}
            className={`${inputClass} mt-2`}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="model-vin" className="eyebrow block">
          VIN (if available)
        </label>
        <input
          id="model-vin"
          name="model-vin"
          type="text"
          autoComplete="off"
          placeholder="17 characters, on the windshield or door jamb"
          maxLength={17}
          value={form.vin}
          onChange={(event) => update({ vin: event.target.value.toUpperCase() })}
          className={`${inputClass} mt-2 font-mono uppercase tracking-[0.08em]`}
        />
      </div>
    </div>
  );
}