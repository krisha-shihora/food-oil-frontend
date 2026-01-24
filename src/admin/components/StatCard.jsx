/**
 * StatCard - Reusable stat card component for dashboard
 * 
 * @param {Object} props - Component props
 * @param {string} props.title - Stat card title
 * @param {number|string} props.value - Stat value to display
 * @param {React.ComponentType} props.icon - Icon component from lucide-react
 * @param {string} props.iconColor - Tailwind color class for icon background
 * @param {string} props.valueColor - Tailwind color class for value text
 * @param {string} props.className - Additional CSS classes
 */
export const StatCard = ({
  title,
  value,
  icon: Icon,
  iconColor = 'bg-brand-primary',
  valueColor = 'text-gray-900',
  className = '',
}) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow ${className}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className={`text-3xl font-bold ${valueColor}`}>
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
        </div>
        {Icon && (
          <div className={`${iconColor} rounded-lg p-3 ml-4`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
        )}
      </div>
    </div>
  );
};
