import { forwardRef } from 'react';
import { CheckboxProps } from '../../types';
import {
  CHECKBOX_INPUT_STYLES,
  CHECKBOX_LABEL_BASE_STYLES,
  CHECKBOX_PILL_LABEL_CHECKED_STYLES,
  CHECKBOX_PILL_LABEL_UNCHECKED_STYLES,
  CHECKBOX_TEXT_CHECKED_STYLES,
  CHECKBOX_TEXT_UNCHECKED_STYLES,
} from '../../constants';

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, variant = 'default', checked, className = '', ...props }, ref) => {
    if (variant === 'pill' && label) {
      return (
        <label
          className={`
            ${CHECKBOX_LABEL_BASE_STYLES}
            px-3 py-1.5 rounded text-sm
            ${checked ? CHECKBOX_PILL_LABEL_CHECKED_STYLES : CHECKBOX_PILL_LABEL_UNCHECKED_STYLES}
            ${className}
          `}
        >
          <input
            ref={ref}
            type="checkbox"
            checked={checked}
            className={CHECKBOX_INPUT_STYLES}
            {...props}
          />
          <span className={checked ? CHECKBOX_TEXT_CHECKED_STYLES : CHECKBOX_TEXT_UNCHECKED_STYLES}>
            {label}
          </span>
        </label>
      );
    }

    return (
      <label className={`${CHECKBOX_LABEL_BASE_STYLES} ${className}`}>
        <input
          ref={ref}
          type="checkbox"
          checked={checked}
          className={CHECKBOX_INPUT_STYLES}
          {...props}
        />
        {label && <span className="text-sm">{label}</span>}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;