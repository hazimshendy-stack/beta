const ARABIC_INDIC_ZERO = 0x0660; // ٠
const EASTERN_ARABIC_ZERO = 0x06f0; // ۰

/**
 * Converts Arabic-Indic (٠-٩) and Eastern Arabic/Persian (۰-۹) digits
 * into Western ASCII digits (0-9) for deterministic lookup only.
 */
export function normalizeDigits(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    if (code >= ARABIC_INDIC_ZERO && code <= ARABIC_INDIC_ZERO + 9) {
      out += String(code - ARABIC_INDIC_ZERO);
    } else if (code >= EASTERN_ARABIC_ZERO && code <= EASTERN_ARABIC_ZERO + 9) {
      out += String(code - EASTERN_ARABIC_ZERO);
    } else {
      out += input[i];
    }
  }
  return out;
}
