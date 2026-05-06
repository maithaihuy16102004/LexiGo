import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// LUÔN dùng cn() để merge Tailwind classes
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}
