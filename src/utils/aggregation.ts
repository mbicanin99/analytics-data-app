import { CSVData, TimeResolution, AggregationMethod, ChartSeries } from '../types';
import { calculatePercentileAcrossPaths } from './percentile';
import { getPeriodKey, dateFromPeriodKey } from './timezone';

/**
 * Process CSV data to generate chart series for selected percentiles
 *
 * Logic:
 * - Hourly: Calculate percentile across all paths for each timestamp
 * - Daily/Monthly:
 *   1. Group data by period (in Central time)
 *   2. For each path, aggregate values within the period using min/max/mean
 *   3. Calculate percentile across all aggregated path values for that period
 */
export function processData(
  csvData: CSVData,
  resolution: TimeResolution,
  aggregation: AggregationMethod,
  percentiles: number[]
): ChartSeries[] {
  if (resolution === 'hourly') {
    return processHourly(csvData, percentiles);
  } else {
    return processPeriodic(csvData, resolution, aggregation, percentiles);
  }
}

/**
 * Process hourly data: calculate percentiles across paths for each timestamp
 */
function processHourly(csvData: CSVData, percentiles: number[]): ChartSeries[] {
  const series: ChartSeries[] = percentiles.map((p) => ({
    percentile: p,
    data: [],
  }));

  for (let timestampIndex = 0; timestampIndex < csvData.timestamps.length; timestampIndex++) {
    const timestamp = csvData.timestamps[timestampIndex];

    const pathValues: number[] = csvData.paths.map((path) => path[timestampIndex]);

    percentiles.forEach((percentile, seriesIndex) => {
      const value = calculatePercentileAcrossPaths(pathValues, percentile);
      series[seriesIndex].data.push({
        timestamp,
        value,
      });
    });
  }

  return series;
}

/**
 * Process daily/monthly data:
 * 1. Group by period (in Central time)
 * 2. Aggregate each path within period
 * 3. Calculate percentile across aggregated paths
 */
function processPeriodic(
  csvData: CSVData,
  resolution: TimeResolution,
  aggregation: AggregationMethod,
  percentiles: number[]
): ChartSeries[] {
  const periodMap = new Map<string, number[][]>(); // periodKey -> [pathIndex][values in period]

  for (let timestampIndex = 0; timestampIndex < csvData.timestamps.length; timestampIndex++) {
    const timestamp = csvData.timestamps[timestampIndex];
    const periodKey = getPeriodKey(timestamp, resolution);

    if (!periodMap.has(periodKey)) {
      periodMap.set(periodKey, csvData.paths.map(() => []));
    }

    const periodData = periodMap.get(periodKey)!;

    csvData.paths.forEach((path, pathIndex) => {
      periodData[pathIndex].push(path[timestampIndex]);
    });
  }

  const sortedPeriods = Array.from(periodMap.keys()).sort();

  const series: ChartSeries[] = percentiles.map((p) => ({
    percentile: p,
    data: [],
  }));

  for (const periodKey of sortedPeriods) {
    const periodData = periodMap.get(periodKey)!;

    const aggregatedPathValues: number[] = periodData.map((pathValues) =>
      aggregateValues(pathValues, aggregation)
    );

    percentiles.forEach((percentile, seriesIndex) => {
      const value = calculatePercentileAcrossPaths(aggregatedPathValues, percentile);

      series[seriesIndex].data.push({
        timestamp: dateFromPeriodKey(periodKey, resolution),
        value,
      });
    });
  }

  return series;
}

/**
 * Aggregate an array of values using the specified method
 */
function aggregateValues(values: number[], method: AggregationMethod): number {
  if (values.length === 0) {
    throw new Error('Cannot aggregate empty array');
  }

  switch (method) {
    case 'min':
      return Math.min(...values);
    case 'max':
      return Math.max(...values);
    case 'mean':
      return values.reduce((sum, val) => sum + val, 0) / values.length;
  }
}
