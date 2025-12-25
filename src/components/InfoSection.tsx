import { InfoSectionProps } from '../types';

function InfoSection({ items, data }: InfoSectionProps) {
  return (
    <div className="p-4 bg-white rounded border border-gray-200">
      <div className="text-sm text-gray-600">
        {items.map((item, index) => (
          <span key={item.id}>
            {index > 0 && ' • '}
            <strong>{item.label}:</strong> {item.getValue(data)}
          </span>
        ))}
      </div>
    </div>
  );
}

export default InfoSection;