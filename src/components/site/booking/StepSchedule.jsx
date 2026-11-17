import ChoiceGrid from "./ChoiceGrid";
import { TIME_SLOTS, inputClass } from "./options";

export default function StepSchedule({ form, update, minDate }) {
  return (
    <div>
      <h3 className="font-heading text-lg font-semibold tracking-tight text-white">
        When would you like to drop it off?
      </h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
        The shop is open Monday through Friday, 7:30 AM to 5:00 PM. We confirm the exact
        window by phone.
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
          className={`${inputClass} mt-2 max-w-xs [color-scheme:dark]`}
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

      <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-3.5 transition-colors hover:border-white/20">
        <input
          type="checkbox"
          checked={form.loaner}
          onChange={(event) => update({ loaner: event.target.checked })}
          className="mt-0.5 h-4 w-4 accent-[hsl(var(--accent))]"
        />
        <span>
          <span className="block text-[13px] font-medium text-white">
            Request a free loaner car
          </span>
          <span className="mt-0.5 block text-[12px] leading-relaxed text-muted-foreground">
            Available with major services, subject to availability. We will confirm with your
            appointment.
          </span>
        </span>
      </label>
    </div>
  );
}