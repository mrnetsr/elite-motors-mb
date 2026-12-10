const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function toIso(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function fromIso(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return null;
  if (date.getMonth() !== Number(match[2]) - 1 || date.getDate() !== Number(match[3])) return null;
  return date;
}

export function formatDate(iso) {
  const date = fromIso(iso);
  if (!date) return "";
  return `${MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

// Accepts MM/DD/YYYY or YYYY-MM-DD and returns an ISO date, or "" when unreadable.
export function parseInputDate(text) {
  const value = (text || "").trim();
  let match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value);
  if (match) {
    return toIso(new Date(Number(match[3]), Number(match[1]) - 1, Number(match[2])));
  }
  match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(value);
  if (match) {
    return toIso(new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  }
  return "";
}

export function isWeekend(iso) {
  const date = fromIso(iso);
  if (!date) return false;
  const day = date.getDay();
  return day === 0 || day === 6;
}

export function isPast(iso, minDate) {
  if (!iso || !minDate) return false;
  return iso < minDate;
}

export function isUnavailable(iso, minDate) {
  return isPast(iso, minDate) || isWeekend(iso);
}