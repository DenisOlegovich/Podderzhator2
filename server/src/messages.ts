import { SUPPORT_PHRASES } from './support-phrases.js'

export type Gender = 'male' | 'female'

/** 777 фраз (чередование: поддержка — комплимент); пол в запросе на индекс не влияет. */
export function pickMessage(seed: number, _gender: Gender): string {
  const i = Math.abs(seed) % SUPPORT_PHRASES.length
  return SUPPORT_PHRASES[i]!
}

export function parseGender(value: unknown): Gender {
  if (value === 'female') return 'female'
  return 'male'
}
