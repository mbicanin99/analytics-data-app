import { InfoItem, HeaderProps } from '../types';

export const HEADER_CONTENT: HeaderProps = {
  title: 'Load Data Analyzer',
  description: 'Percentile analysis for load simulation data',
};

export const INFO_ITEMS: InfoItem[] = [
  {
    id: 'datapoints',
    label: 'Data points',
    getValue: (data) => data.timestamps.length.toLocaleString(),
  },
  {
    id: 'paths',
    label: 'Simulation paths',
    getValue: (data) => data.paths.length.toLocaleString(),
  },
  {
    id: 'timezone',
    label: 'Time zone',
    getValue: () => 'US/Central',
  },
];