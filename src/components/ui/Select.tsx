import { forwardRef } from 'react';
import { SelectProps } from '../../types';
import {
  SELECT_BASE_STYLES,
  SELECT_ERROR_STYLES,
  SELECT_DISABLED_STYLES,
  SELECT_ARROW_ICON_ENABLED,
  SELECT_ARROW_ICON_DISABLED,
} from '../../constants';

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ children, error, helperText, className = '', disabled, ...props }, ref) => {
    const bgImage = disabled ? SELECT_ARROW_ICON_DISABLED : SELECT_ARROW_ICON_ENABLED;

    return (
      <div className="w-full">
        <select
          ref={ref}
          disabled={disabled}
          style={{ backgroundImage: bgImage }}
          className={`
            ${SELECT_BASE_STYLES}
            ${error ? SELECT_ERROR_STYLES : ''}
            ${disabled ? SELECT_DISABLED_STYLES : ''}
            ${className}
          `}
          {...props}
        >
          {children}
        </select>
        {helperText && (
          <p className={`mt-1 text-xs ${error ? 'text-red-500' : 'text-neutral-500'}`}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;