export function formatDate(
  value: string | number | Date,
  locale = "en-GB",
  options: Intl.DateTimeFormatOptions = { dateStyle: "medium" },
) {
  return new Intl.DateTimeFormat(locale, options).format(new Date(value));
}
