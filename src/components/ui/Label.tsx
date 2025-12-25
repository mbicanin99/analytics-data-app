import { LabelProps } from '../../types';
import { LABEL_BASE_STYLES } from '../../constants';

function Label({ children, required, className = '', ...props }: LabelProps) {
  return (
    <label className={`${LABEL_BASE_STYLES} ${className}`} {...props}>
      {children}
      {required && <span className="text-red-500">*</span>}
    </label>
  );
}

export default Label;