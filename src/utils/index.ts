export function getNumberFromString(txt?: string | number): number {
  if (typeof txt === "string") {
    const number = txt.match(/\d/g)?.join("");

    const num = +(number ?? 0);

    return num;
  }

  return txt ?? 0;
}

export function getFiniteNumber(num: number) {
  if (
    num === Number.POSITIVE_INFINITY ||
    num === Number.NEGATIVE_INFINITY ||
    num < 0
  ) {
    return 0;
  }

  return num;
}
