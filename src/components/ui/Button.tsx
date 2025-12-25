import { ButtonProps } from '../../types';
import { BUTTON_VARIANT_STYLES, BUTTON_SIZE_STYLES, BUTTON_BASE_STYLES } from '../../constants';

function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        ${BUTTON_BASE_STYLES}
        ${BUTTON_VARIANT_STYLES[variant]}
        ${BUTTON_SIZE_STYLES[size]}
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}

export default Button;
