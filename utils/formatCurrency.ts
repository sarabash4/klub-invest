export function formatCurrency(value: number, currency = "EUR", locale = "en-EU") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}
