import { CSVData } from '../types';

/**
 * Parse CSV file containing timestamp column and simulation path columns
 */
export async function parseCSV(fileContent: string): Promise<CSVData> {
  const lines = fileContent.trim().split('\n');

  if (lines.length < 2) {
    throw new Error('CSV file must contain at least a header row and one data row');
  }

  const timestamps: Date[] = [];
  const paths: number[][] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const values = parseCSVLine(line);

    if (i === 0) {
      const numPaths = values.length - 1; // Exclude timestamp column
      for (let j = 0; j < numPaths; j++) {
        paths.push([]);
      }
    } else {
      // Data row
      if (values.length < 2) {
        throw new Error(`Invalid row at line ${i + 1}: insufficient columns`);
      }

      const timestamp = parseTimestamp(values[0]);
      if (isNaN(timestamp.getTime())) {
        throw new Error(`Invalid timestamp at line ${i + 1}: ${values[0]}`);
      }
      timestamps.push(timestamp);

      for (let j = 1; j < values.length; j++) {
        const value = parseFloat(values[j]);
        if (isNaN(value)) {
          throw new Error(`Invalid numeric value at line ${i + 1}, column ${j + 1}: ${values[j]}`);
        }
        paths[j - 1].push(value);
      }
    }
  }

  return { timestamps, paths };
}

/**
 * Parse a single CSV line, handling quoted values
 */
function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  result.push(current.trim());
  return result;
}

/**
 * Parse timestamp string into Date object (UTC)
 */
function parseTimestamp(value: string): Date {
  let date = new Date(value);

  if (isNaN(date.getTime())) {
    date = new Date(value + 'Z');
  }

  return date;
}
