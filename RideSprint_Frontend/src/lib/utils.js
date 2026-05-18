import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const formatDate = (date) =>
  date && !Number.isNaN(new Date(date).getTime())
    ? new Date(date).toLocaleDateString("en-GB")
    : "-";