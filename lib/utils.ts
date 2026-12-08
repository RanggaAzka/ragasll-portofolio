import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Clamp a number between min and max. */
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/** True when a link points somewhere real (not empty, "#", or undefined). */
export function isRealHref(href?: string): href is string {
  return typeof href === "string" && href.trim() !== "" && href !== "#";
}
