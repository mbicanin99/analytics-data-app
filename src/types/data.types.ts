/**
 * Data-related type definitions
 */

export interface CSVData {
  timestamps: Date[]; // UTC timestamps
  paths: number[][]; // paths[pathIndex][timestampIndex]
}

export interface ProcessedDataPoint {
  timestamp: Date; // US/Central time
  value: number;
}

export interface ChartSeries {
  percentile: number;
  data: ProcessedDataPoint[];
}