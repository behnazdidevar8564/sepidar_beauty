const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toFaDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

export function toEnDigits(value: string): string {
  return value.replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)));
}

export function formatPrice(value: number): string {
  return toFaDigits(Math.round(value).toLocaleString("en-US"));
}

export function formatToman(value: number): string {
  return `${formatPrice(value)} تومان`;
}

export function formatDateFa(iso: string): string {
  try {
    return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function slugHref(slug: string): string {
  // Persian slugs are kept readable in hrefs; browsers encode them automatically.
  return `/${slug.replace(/^\/+|\/+$/g, "")}/`;
}
