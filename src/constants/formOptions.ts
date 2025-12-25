import { TimeResolution, AggregationMethod } from '../types';

export const TIME_RESOLUTION_OPTIONS = [
  { value: 'hourly' as TimeResolution, label: 'Hourly' },
  { value: 'daily' as TimeResolution, label: 'Daily' },
  { value: 'monthly' as TimeResolution, label: 'Monthly' },
];

export const AGGREGATION_METHOD_OPTIONS = [
  { value: 'min' as AggregationMethod, label: 'Minimum' },
  { value: 'max' as AggregationMethod, label: 'Maximum' },
  { value: 'mean' as AggregationMethod, label: 'Mean' },
];