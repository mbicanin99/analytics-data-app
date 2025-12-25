import { ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react';
import { TimeResolution, AggregationMethod, ButtonVariant, ButtonSize, CheckboxVariant } from './ui.types';
import { ChartSeries, CSVData } from './data.types';
export interface ChartProps {
  series: ChartSeries[];
  resolution: TimeResolution;
  title?: string;
}

export interface ControlsProps {
  resolution: TimeResolution;
  aggregation: AggregationMethod;
  selectedPercentiles: number[];
  onResolutionChange: (resolution: TimeResolution) => void;
  onAggregationChange: (aggregation: AggregationMethod) => void;
  onPercentilesChange: (percentiles: number[]) => void;
}

export interface FileUploadProps {
  onFileUpload: (file: File) => void;
  isLoading: boolean;
}

export interface HeaderProps {
  title: string;
  description: string;
}

export interface InfoItem {
  id: string;
  label: string;
  getValue: (data: CSVData) => string;
}

export interface InfoSectionProps {
  items: InfoItem[];
  data: CSVData;
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  children: ReactNode;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  helperText?: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  children: ReactNode;
  error?: boolean;
  helperText?: string;
}

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  variant?: CheckboxVariant;
}

export interface LabelProps {
  htmlFor?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}