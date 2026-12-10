import TextField from "./TextField";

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
          <TextField
            id="customer-name"
            value={form.name}
            onChange={(name) => update({ name })}
            autoComplete="name"
            placeholder="Alex Whitfield"
            className="mt-2"
          />
        </div>
        <div>
          <label htmlFor="customer-phone" className="eyebrow block">
            Phone
          </label>
          <TextField
            id="customer-phone"
            value={form.phone}
            onChange={(phone) => update({ phone })}
            type="tel"
            autoComplete="tel"
            placeholder="(949) 555-0134"
            className="mt-2"
          />
        </div>
        <div>
          <label htmlFor="customer-email" className="eyebrow block">
            Email
          </label>
          <TextField
            id="customer-email"
            value={form.email}
            onChange={(email) => update({ email })}
            type="email"
            autoComplete="email"
            placeholder="you@email.com"
            className="mt-2"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="customer-notes" className="eyebrow block">
            Anything else? (optional)
          </label>
          <TextField
            id="customer-notes"
            value={form.notes}
            onChange={(notes) => update({ notes })}
            rows={3}
            placeholder="Warning lights, noises, or anything else we should know"
            className="mt-2 resize-none"
          />
        </div>
      </div>
    </div>
  );
}