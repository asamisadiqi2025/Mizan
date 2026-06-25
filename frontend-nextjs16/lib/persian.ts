// Persian/Dari formatting helpers

export const formatNumber = (n: number): string => {
  return new Intl.NumberFormat("fa-IR").format(n);
};

export const formatCurrency = (
  amount: number,
  currency: "AFN" | "USD" | "IRR" = "AFN"
): string => {
  const symbols = { AFN: "؋", USD: "$", IRR: "﷼" };
  const labels = { AFN: "افغانی", USD: "دالر", IRR: "تومان" };
  return `${formatNumber(amount)} ${symbols[currency]}`;
};

export const formatCurrencyLong = (
  amount: number,
  currency: "AFN" | "USD" | "IRR" = "AFN"
): string => {
  const labels = { AFN: "افغانی", USD: "دالر", IRR: "تومان" };
  return `${formatNumber(amount)} ${labels[currency]}`;
};

// Convert Gregorian to Solar Hijri (Jalali) approximation for display
const PERSIAN_MONTHS = [
  "حمل", "ثور", "جوزا", "سرطان", "اسد", "سنبله",
  "میزان", "عقرب", "قوس", "جدی", "دلو", "حوت",
];

export const toJalali = (date: Date): { year: number; month: number; day: number } => {
  // Algorithm from https://github.com/jalaali/jalaali-js (MIT)
  const gy = date.getFullYear();
  const gm = date.getMonth() + 1;
  const gd = date.getDate();
  const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  let jy = gy <= 1600 ? 0 : 979;
  const gy2 = gy <= 1600 ? gy + 621 : gy - 1600;
  const gy3 = gm > 2 ? gy2 + 1 : gy2;
  let days =
    365 * gy2 +
    Math.floor((gy3 + 3) / 4) -
    Math.floor((gy3 + 99) / 100) +
    Math.floor((gy3 + 399) / 400) -
    80 +
    gd +
    g_d_m[gm - 1];
  jy += 33 * Math.floor(days / 12053);
  days %= 12053;
  jy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    jy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  const jm =
    days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
  const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
  return { year: jy, month: jm, day: jd };
};

export const formatJalaliDate = (date: Date | string): string => {
  const d = typeof date === "string" ? new Date(date) : date;
  const { year, month, day } = toJalali(d);
  return `${formatNumber(year)}/${String(month).padStart(2, "0")}/${String(day).padStart(2, "0")}`;
};

export const formatJalaliDateLong = (date: Date | string): string => {
  const d = typeof date === "string" ? new Date(date) : date;
  const { year, month, day } = toJalali(d);
  return `${formatNumber(day)} ${PERSIAN_MONTHS[month - 1]} ${formatNumber(year)}`;
};

export const formatPhone = (phone: string): string => {
  // Format +93 7X XXX XXXX
  if (!phone) return "";
  const cleaned = phone.replace(/\s/g, "");
  if (cleaned.startsWith("+93")) {
    const rest = cleaned.slice(3);
    return `+93 ${rest.slice(0, 2)} ${rest.slice(2, 5)} ${rest.slice(5)}`;
  }
  return phone;
};

export const validateAfghanPhone = (phone: string): boolean => {
  return /^\+93[7][0-9]{8}$/.test(phone.replace(/\s/g, ""));
};

export const daysUntil = (date: Date | string): number => {
  const target = typeof date === "string" ? new Date(date) : date;
  const today = new Date();
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
};
