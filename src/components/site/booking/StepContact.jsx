import { inputClass } from "./options";

export default function StepContact({ form, update }) {
  return (
    <div>
      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
        Where should we send the estimate?
      </h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
        A service writer or the owner will confirm pricing and your drop-off window within one
        business day.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="customer-name" className="eyebrow block">
            Full name
          </label>
          <input
            id="customer-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(event) => update({ name: event.target.value })}
            placeholder="Alex Whitfield"
            className={`${inputClass} mt-2`}
          />
        </div>
        <div>
          <label htmlFor="customer-phone" className="eyebrow block">
            Phone
          </label>
          <input
            id="customer-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => update({ phone: event.target.value })}
            placeholder="(949) 555-0134"
            className={`${inputClass} mt-2`}
          />
        </div>
        <div>
          <label htmlFor="customer-email" className="eyebrow block">
            Email
          </label>
          <input
            id="customer-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => update({ email: event.target.value })}
            placeholder="you@email.com"
            className={`${inputClass} mt-2`}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="customer-notes" className="eyebrow block">
            Warning lights, noises, or anything else we should know
          </label>
          <textarea
            id="customer-notes"
            rows={3}
            value={form.notes}
            onChange={(event) => update({ notes: event.target.value })}
            placeholder="Year, mileage, or the noise you are hearing."
            className={`${inputClass} mt-2 resize-none`}
          />
        </div>
      </div>
    </div>
  );
}