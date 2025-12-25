import { ControlsProps, TimeResolution, AggregationMethod } from '../types';
import { Label, Select, Checkbox } from './ui';
import {
  COMMON_PERCENTILES,
  TIME_RESOLUTION_OPTIONS,
  AGGREGATION_METHOD_OPTIONS,
} from '../constants';
import { toggleNumber } from '../helpers';

function Controls({
  resolution,
  aggregation,
  selectedPercentiles,
  onResolutionChange,
  onAggregationChange,
  onPercentilesChange,
}: ControlsProps) {
  const handlePercentileToggle = (percentile: number) => {
    onPercentilesChange(toggleNumber(selectedPercentiles, percentile));
  };

  const selectControls = [
    {
      label: 'Time Resolution',
      value: resolution,
      options: TIME_RESOLUTION_OPTIONS,
      onChange: (e: React.ChangeEvent<HTMLSelectElement>) =>
        onResolutionChange(e.target.value as TimeResolution),
    },
    {
      label: 'Aggregation',
      value: aggregation,
      options: AGGREGATION_METHOD_OPTIONS,
      onChange: (e: React.ChangeEvent<HTMLSelectElement>) =>
        onAggregationChange(e.target.value as AggregationMethod),
      disabled: resolution === 'hourly',
      helperText: resolution === 'hourly' ? '(Not applicable for hourly)' : undefined,
    },
  ];

  return (
    <div className="p-6 bg-white rounded-lg border border-gray-200 flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {selectControls.map((control) => (
          <div key={control.label} className="flex flex-col gap-1">
            <Label>{control.label}</Label>
            <Select
              value={control.value}
              onChange={control.onChange}
              disabled={control.disabled}
              helperText={control.helperText}
            >
              {control.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-1">
        <Label>Percentiles</Label>
        <div className="flex flex-wrap gap-2">
          {COMMON_PERCENTILES.map((p) => (
            <Checkbox
              key={p}
              variant="pill"
              label={`P${p}`}
              checked={selectedPercentiles.includes(p)}
              onChange={() => handlePercentileToggle(p)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Controls;
