const ARABIC_INDIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function toAsciiDigits(input: string): string {
  return input.replace(/[٠-٩]/g, (digit) =>
    String(ARABIC_INDIC_DIGITS.indexOf(digit)),
  );
}

/** Normalize an Algerian mobile number, or return null when it is invalid. */
export function normalizePhone(input: string): string | null {
  const compact = toAsciiDigits(input).replace(/[\s.()-]/g, "");
  const local = compact
    .replace(/^\+213(?=[567])/, "0")
    .replace(/^00213(?=[567])/, "0")
    .replace(/^213(?=[567])/, "0");

  if (!/^0[567]\d{8}$/.test(local)) return null;

  const subscriber = local.slice(2);
  if (/^(\d)\1{7}$/.test(subscriber)) return null;

  let ascending = true;
  let descending = true;
  for (let index = 1; index < subscriber.length; index += 1) {
    const previous = Number(subscriber[index - 1]);
    const current = Number(subscriber[index]);
    if (current !== previous + 1) ascending = false;
    if (current !== previous - 1) descending = false;
  }
  if (ascending || descending) return null;

  return local;
}

export function isInvalidPhoneError(error: unknown): boolean {
  return error instanceof Error && error.message.includes("invalid_phone");
}
