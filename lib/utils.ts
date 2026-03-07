import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Returns the Supabase-uploaded URL if non-empty, otherwise returns the local public/ fallback.
 * Safe to use in both client and server components.
 */
export function imgSrc(dbUrl: string | undefined, fallback: string): string {
  if (dbUrl && dbUrl.trim() !== "") return dbUrl;
  return fallback;
}
