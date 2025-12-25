import { ButtonVariant, ButtonSize } from '../types';

// Button styles
export const BUTTON_VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50',
  secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
  ghost: 'bg-transparent text-blue-600 hover:bg-blue-50',
};

export const BUTTON_SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2',
  lg: 'px-6 py-2.5',
};

export const BUTTON_BASE_STYLES = 'inline-flex items-center gap-2 font-medium rounded cursor-pointer transition-colors';

// Checkbox styles
export const CHECKBOX_INPUT_STYLES = 'w-4 h-4 cursor-pointer';
export const CHECKBOX_LABEL_BASE_STYLES = 'flex items-center gap-2 cursor-pointer';
export const CHECKBOX_PILL_LABEL_CHECKED_STYLES = 'bg-blue-100 border border-blue-500';
export const CHECKBOX_PILL_LABEL_UNCHECKED_STYLES = 'bg-gray-100 border border-gray-300 hover:border-gray-400';
export const CHECKBOX_TEXT_CHECKED_STYLES = 'text-blue-700';
export const CHECKBOX_TEXT_UNCHECKED_STYLES = 'text-gray-700';

// Input styles
export const INPUT_BASE_STYLES = 'w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500';
export const INPUT_ERROR_STYLES = 'border-red-500 focus:ring-red-500';

// Select styles
export const SELECT_BASE_STYLES = 'w-full px-3 py-2 border border-gray-300 rounded bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500';
export const SELECT_ERROR_STYLES = 'border-red-500 focus:ring-red-500';
export const SELECT_DISABLED_STYLES = 'bg-gray-100 text-gray-500 cursor-not-allowed';
export const SELECT_ARROW_ICON_ENABLED = '';
export const SELECT_ARROW_ICON_DISABLED = '';

// Label styles
export const LABEL_BASE_STYLES = 'flex gap-1 text-sm font-medium text-gray-700';