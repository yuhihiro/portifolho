import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { CSSProperties } from 'react'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Atraso da animação de entrada (usado com a classe `.reveal`). */
export function delay(ms: number): CSSProperties {
  return { '--delay': `${ms}ms` } as CSSProperties
}
