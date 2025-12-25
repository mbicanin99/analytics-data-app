export function toggleNumber(array: number[], number: number): number[] {
  const itemExists = array.includes(number);

  if (itemExists) {
    return array.filter((item) => item !== number);
  }

  return [...array, number].sort((a, b) => a - b);
}