/**
 * Timezone utilities for converting between UTC and US/Central time
 *
 * US/Central is CST (UTC-6) or CDT (UTC-5) depending on daylight saving time.
 * Use the browser's Intl API for accurate timezone conversion.
 */

/**
 * Convert UTC Date to US/Central time zone
 * Returns a new Date object representing the same moment in time,
 * but wll use it with US/Central-aware formatting
 */
export function utcToCentral(utcDate: Date): Date {
  return new Date(utcDate);
}

/**
 * Format date in US/Central timezone
 */
export function formatCentralTime(date: Date, includeTime: boolean = true): string {
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    ...(includeTime && {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }),
  };

  return new Intl.DateTimeFormat('en-US', options).format(date);
}

/**
 * Get date components in US/Central timezone
 * Used for aggregation by day/month
 */
export function getDateComponentsCentral(date: Date): {
  year: number;
  month: number;
  day: number;
  hour: number;
} {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const partsMap = Object.fromEntries(
    parts.map(({ type, value }) => [type, value])
  );

  return {
    year: parseInt(partsMap.year),
    month: parseInt(partsMap.month),
    day: parseInt(partsMap.day),
    hour: parseInt(partsMap.hour),
  };
}

/**
 * Get a key for grouping by time period in US/Central
 */
export function getPeriodKey(
  date: Date,
  resolution: 'hourly' | 'daily' | 'monthly'
): string {
  const { year, month, day, hour } = getDateComponentsCentral(date);

  switch (resolution) {
    case 'hourly':
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')} ${String(hour).padStart(2, '0')}:00`;
    case 'daily':
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    case 'monthly':
      return `${year}-${String(month).padStart(2, '0')}`;
  }
}

/**
 * Create a Date object from period key (in Central time)
 */
export function dateFromPeriodKey(key: string, resolution: 'hourly' | 'daily' | 'monthly'): Date {
  // Parse the key and create a date string that will be interpreted in Central time
  // Then convert it properly
  let dateStr: string;

  switch (resolution) {
    case 'hourly':
      // key format: "2024-01-15 13:00"
      dateStr = key + ':00';
      break;
    case 'daily':
      dateStr = key + ' 00:00:00';
      break;
    case 'monthly':
      dateStr = key + '-01 00:00:00';
      break;
  }

  // Create a date in Central time by using Intl API
  // This is a simplified approach - create a UTC date and adjust
  const parts = dateStr.match(/(\d+)-(\d+)-(\d+)(?: (\d+):(\d+):(\d+))?/);
  if (!parts) {
    throw new Error(`Invalid date key: ${key}`);
  }

  const [, year, month, day, hour = '0', minute = '0', second = '0'] = parts;

  // Create date string that represents Central time
  const centralDateStr = `${year}-${month}-${day}T${hour}:${minute}:${second}`;

  const testDate = new Date(centralDateStr + 'Z');
  const centralOffset = getCentralOffsetMinutes(testDate);

  // Adjust to get actual UTC time that corresponds to this Central time
  const utcDate = new Date(testDate.getTime() + centralOffset * 60 * 1000);

  return utcDate;
}

/**
 * Get the offset in minutes for US/Central time at a given date
 * Negative offset means behind UTC
 */
function getCentralOffsetMinutes(date: Date): number {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
  });

  const utcFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
  });

  const centralStr = formatter.format(date);
  const utcStr = utcFormatter.format(date);

  const centralDate = new Date(centralStr);
  const utcDate = new Date(utcStr);

  const offsetMs = utcDate.getTime() - centralDate.getTime();
  return offsetMs / (60 * 1000);
}
