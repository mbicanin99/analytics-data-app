/**
 * Calculate percentile using linear interpolation (same as NumPy's default method)
 */
export function calculatePercentile(values: number[], percentile: number): number {
  if (values.length === 0) {
    throw new Error('Cannot calculate percentile of empty array');
  }

  if (percentile < 1 || percentile > 99) {
    throw new Error('Percentile must be between 1 and 99');
  }

  const sorted = [...values].sort((a, b) => a - b);

  const index = (percentile / 100) * (sorted.length - 1);
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  const weight = index - lower;

  if (lower === upper) {
    return sorted[lower];
  }

  return sorted[lower] * (1 - weight) + sorted[upper] * weight;
}

/**
 * Calculate percentile across all paths for a single timestamp
 */
export function calculatePercentileAcrossPaths(
  pathValues: number[],
  percentile: number
): number {
  return calculatePercentile(pathValues, percentile);
}
