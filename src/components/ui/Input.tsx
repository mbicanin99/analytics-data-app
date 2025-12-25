import { forwardRef } from 'react';
import { InputProps } from '../../types';
import { INPUT_BASE_STYLES, INPUT_ERROR_STYLES } from '../../constants';

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, helperText, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          ref={ref}
          className={`
            ${INPUT_BASE_STYLES}
            ${error ? INPUT_ERROR_STYLES : ''}
            ${className}
          `}
          {...props}
        />
        {helperText && (
          <p className={`mt-1 text-xs ${error ? 'text-red-500' : 'text-neutral-500'}`}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;