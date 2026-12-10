import ChoiceGrid from "./ChoiceGrid";
import DatePicker from "./DatePicker";
import { TIME_SLOTS } from "./options";
import { isPast, isWeekend } from "./dates";

export default function StepSchedule({ form, update, minDate }) {
  const dateMessage = !form.date
    ? ""
    : isWeekend(form.date)
      ? "The shop is closed Saturdays and Sundays. Choose a weekday."
      : isPast(form.date, minDate)
        ? "That date has already passed. Choose today or a later date."
        : "";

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
        <DatePicker
          id="preferred-date"
          value={form.date}
          minDate={minDate}
          onChange={(date) => update({ date })}
        />
        {dateMessage && (
          <p role="alert" className="mt-2 text-[12px] font-medium text-destructive">
            {dateMessage}
          </p>
        )}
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