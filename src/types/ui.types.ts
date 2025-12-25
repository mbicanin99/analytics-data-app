import { CSVData } from './data.types';

export type TimeResolution = 'hourly' | 'daily' | 'monthly';
export type AggregationMethod = 'min' | 'max' | 'mean';

export interface AppState {
  csvData: CSVData | null;
  resolution: TimeResolution;
  aggregation: AggregationMethod;
  selectedPercentiles: number[];
  isLoading: boolean;
}

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type CheckboxVariant = 'default' | 'pill';