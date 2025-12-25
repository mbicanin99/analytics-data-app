import { ReactNode } from 'react';

interface EmptyStateProps {
  message: string | ReactNode;
  icon?: ReactNode;
  className?: string;
}

function EmptyState({ message, icon, className = '' }: EmptyStateProps) {
  return (
    <div className={`p-8 text-center text-gray-500 flex flex-col items-center gap-3 ${className}`}>
      {icon && <div>{icon}</div>}
      <p>{message}</p>
    </div>
  );
}

export default EmptyState;