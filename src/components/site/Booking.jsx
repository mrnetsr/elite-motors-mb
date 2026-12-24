import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { STEPS } from "./booking/options";
import { isUnavailable } from "./booking/dates";
import StepModel from "./booking/StepModel";
import StepService from "./booking/StepService";
import StepSchedule from "./booking/StepSchedule";
import StepContact from "./booking/StepContact";
import RequestSummary from "./booking/RequestSummary";
import ShopPhotos from "@/components/site/ShopPhotos";

const EMPTY_FORM = {
  model: "",
  year: "",
  mileage: "",
  vin: "",
  service: [],
  date: "",
  time: "",
  loaner: false,
  name: "",
  email: "",
  phone: "",
  notes: "",
};

function isStepValid(step, form, minDate) {
  if (step === 0) return Boolean(form.model) && form.year.trim().length === 4;
  if (step === 1) return form.service.length > 0;
  if (step === 2) {
    return Boolean(form.date && form.time) && !isUnavailable(form.date, minDate);
  }
  return (
    form.name.trim().length > 1 &&
    /^\S+@\S+\.\S+$/.test(form.email.trim()) &&
    form.phone.replace(/\D/g, "").length >= 10
  );
}

export default function Booking({ presetService, presetToken, showPhotos = true }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [minDate, setMinDate] = useState("");
  const cardRef = useRef(null);

  const revealCard = () => {
    const card = cardRef.current;
    if (!card) return;
    const { top } = card.getBoundingClientRect();
    if (top < 0 || top > window.innerHeight * 0.5) {
      card.scrollIntoView({ block: "start" });
    }
  };

  useEffect(() => {
    const today = new Date();
    const offset = today.getTimezoneOffset();
    setMinDate(new Date(today.getTime() - offset * 60000).toISOString().slice(0, 10));
  }, []);

  useEffect(() => {
    if (!presetService) return;
    setForm((prev) => ({ ...prev, service: [presetService] }));
    setSubmitted(false);
    setError("");
    setStep(0);
  }, [presetService, presetToken]);

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  const handleNext = () => {
    if (!isStepValid(step, form, minDate)) {
      setError(
        step === 3
          ? "Add your name, a valid email and a 10-digit phone number so we can reach you."
          : step === 2
            ? "Choose a weekday drop-off date and a time window to continue."
            : step === 0
              ? "Select your model and enter the four-digit model year to continue."
              : "Select at least one service above to continue."
      );
      return;
    }
    setError("");
    setStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    cardRef.current?.focus({ preventScroll: true });
    revealCard();
  };

  const handleSubmit = async () => {
    if (!isStepValid(3, form)) {
      setError("Add your name, a valid email and a 10-digit phone number so we can reach you.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/public-routes/service-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          model: form.model,
          model_year: form.year.trim(),
          mileage: form.mileage.trim(),
          vin: form.vin.trim(),
          service: form.service.join(", "),
          preferred_date: form.date,
          preferred_time: form.time,
          loaner_requested: form.loaner,
          notes: form.notes.trim(),
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      setSubmitted(true);
      revealCard();
    } catch {
      setError("That request did not go through. Please call us at (949) 768-7058.");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setForm(EMPTY_FORM);
    setStep(0);
    setSubmitted(false);
    setError("");
  };

  return (
    <section
      id="booking"
      className="relative scroll-mt-20 overflow-hidden border-b border-border bg-background py-16 lg:py-24"
    >
      <span id="estimate" aria-hidden="true" className="block scroll-mt-20" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 90% at 82% 0%, rgba(69,108,135,0.10) 0%, rgba(69,108,135,0.03) 42%, rgba(255,255,255,0) 72%)",
        }}
      />
      <div className="elite-container relative">
        {showPhotos && <ShopPhotos />}
        <span
          id="start-request"
          aria-hidden="true"
          className="block scroll-mt-24 lg:scroll-mt-28"
        />
        <div className="max-w-[54ch]">
          <span className="eyebrow">Schedule Service</span>
          <h2 className="mt-4 font-heading text-[clamp(1.85rem,3.2vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground">
            Send your Mercedes details in four steps—get a real estimate straight from our desk.
          </h2>
          <span className="title-rule" aria-hidden="true" />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Tell us the car and the service. A service writer or the owner comes back with a
            written estimate and confirms your appointment, usually the same business day.
          </p>
        </div>

        <div
          ref={cardRef}
          tabIndex={-1}
          className="mt-10 scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-card shadow-sm focus:outline-none"
        >
          {submitted ? (
            <div className="p-7 sm:p-10">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                <Check className="h-5 w-5 text-primary" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-foreground">
                Request received{form.name ? `, ${form.name.split(" ")[0]}` : ""}.
              </h3>
              <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
                We have your {form.model} and the {form.service.join(", ")} request for{" "}
                {form.date || "your preferred date"}
                {form.time ? `, ${form.time}` : ""}. Expect a call or email within one business
                day to confirm pricing and drop-off.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="tel:+19497687058"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 bg-primary px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call the shop
                </a>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Send another request
                </button>
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-[1.45fr_0.55fr]">
              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {STEPS.map((label, index) => {
                    const done = index < step;
                    const active = index === step;
                    return (
                      <div key={label} className="flex items-center gap-2">
                        <span
                          className={cn(
                            "flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[10px]",
                            active && "border-primary bg-primary/10 text-primary",
                            done && "border-primary/40 bg-primary/[0.06] text-primary",
                            !active && !done && "border-input text-label"
                          )}
                        >
                          {done ? <Check className="h-3 w-3" aria-hidden="true" /> : index + 1}
                        </span>
                        <span
                          className={cn(
                            "font-mono text-[10px] font-medium uppercase tracking-[0.16em]",
                            active ? "text-foreground" : "text-label"
                          )}
                        >
                          {label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 h-px w-full bg-border">
                  <div
                    className="h-px bg-primary transition-all duration-500 ease-out"
                    style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                  />
                </div>

                <div className="mt-7 min-h-[290px]">
                  {step === 0 && <StepModel form={form} update={update} />}
                  {step === 1 && (
                    <StepService value={form.service} onChange={(service) => update({ service })} />
                  )}
                  {step === 2 && <StepSchedule form={form} update={update} minDate={minDate} />}
                  {step === 3 && <StepContact form={form} update={update} />}
                </div>

                {error && (
                  <p role="alert" className="mt-4 text-[12.5px] text-destructive">
                    {error}
                  </p>
                )}

                <div className="mt-7 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setStep((prev) => Math.max(prev - 1, 0));
                      revealCard();
                    }}
                    disabled={step === 0}
                    className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-0"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Back
                  </button>

                  {step < STEPS.length - 1 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 bg-primary px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      Continue
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 bg-primary px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {submitting ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : null}
                      {submitting ? "Sending" : "Send my request"}
                    </button>
                  )}
                </div>
              </div>

              <div className="border-t border-border lg:border-l lg:border-t-0">
                <RequestSummary form={form} />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}