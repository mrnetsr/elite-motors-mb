import ChoiceGrid from "./ChoiceGrid";
import { TIME_SLOTS, inputClass } from "./options";

export default function StepSchedule({ form, update, minDate }) {
  return (
    <div>
      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
        When would you like to drop it off?
      </h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
        The shop is open Monday through Friday, 7:30 AM to 5:00 PM, with the last drop-off
        window at 4:00 PM. We confirm the exact time by phone.
      </p>

      <div className="mt-5">
        <label htmlFor="preferred-date" className="eyebrow block">
          Preferred date
        </label>
        <input
          id="preferred-date"
          type="date"
          min={minDate}
          value={form.date}
          onChange={(event) => update({ date: event.target.value })}
          className={`${inputClass} mt-2 max-w-xs`}
        />
      </div>

      <div className="mt-5">
        <p className="eyebrow">Drop-off window</p>
        <ChoiceGrid
          options={TIME_SLOTS}
          value={form.time}
          onChange={(time) => update({ time })}
          className="mt-2 grid-cols-2 sm:grid-cols-3"
        />
      </div>

    </div>
  );
}