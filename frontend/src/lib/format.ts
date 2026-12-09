// Formatting helpers. Dates arrive as YYYY-MM-DD and are read as local dates (never UTC).

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function parts(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return {
    day: d,
    month: MONTHS[m - 1],
    year: y,
    long: dt.toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
  };
}

export function rand(amount: string | number | null) {
  const n = Number(amount ?? 0);
  return "R" + n.toLocaleString("en-ZA", { maximumFractionDigits: n % 1 ? 2 : 0 });
}

export function timeRange(start: string, end: string | null) {
  return end ? `${start}–${end}` : start;
}

export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || "27815673815";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
