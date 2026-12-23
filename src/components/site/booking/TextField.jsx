import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { inputClass } from "./options";

/**
 * Uncontrolled text field: the browser owns the text while the visitor types, so
 * fast keystrokes can never be dropped by a re-render. State is still updated on
 * every change, and the field re-syncs when the stored value changes from outside
 * (for example the form reset).
 */
function formatPhone(value) {
  const d = value.replace(/\D/g, "").slice(0, 10);
  if (d.length <= 3) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export default function TextField({
  id,
  value,
  onChange,
  digits = false,
  phone = false,
  uppercase = false,
  maxLength,
  className,
  rows,
  inputRef,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const input = ref.current;
    if (input && document.activeElement !== input && input.value !== value) {
      input.value = value;
    }
  }, [value]);

  const handleChange = (event) => {
    const raw = event.target.value;
    let next = phone ? formatPhone(raw) : raw;
    if (digits) next = next.replace(/\D/g, "");
    if (maxLength) next = next.slice(0, maxLength);
    if (uppercase) next = next.toUpperCase();
    if (next !== raw) event.target.value = next;
    onChange(next);
  };

  const Element = rows ? "textarea" : "input";

  return (
    <Element
      ref={(node) => {
        ref.current = node;
        if (inputRef) inputRef.current = node;
      }}
      id={id}
      name={id}
      {...(rows ? { rows } : { type: "text", autoComplete: "off" })}
      defaultValue={value}
      maxLength={maxLength}
      onChange={handleChange}
      className={cn(inputClass, className)}
      {...rest}
    />
  );
}