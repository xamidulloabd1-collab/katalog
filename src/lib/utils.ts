import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export const fmtPrice = (n: number, cur = "UZS") =>
  new Intl.NumberFormat("uz-UZ", { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(n);
export const uid = () => crypto.randomUUID();
