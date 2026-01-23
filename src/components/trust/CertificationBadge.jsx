import { Award, Shield, CheckCircle } from 'lucide-react';

/**
 * CertificationBadge - Reusable certification badge component
 * Displays certification information with icon and details
 * 
 * @param {Object} props - Component props
 * @param {string} props.name - Certification name
 * @param {string} props.description - Certification description
 * @param {string} props.icon - Icon type: 'award' | 'shield' | 'check' (default: 'award')
 * @param {string} props.iconEmoji - Optional emoji icon (overrides icon prop)
 * @param {string} props.className - Additional CSS classes
 */
export const CertificationBadge = ({
  name,
  description,
  icon = 'award',
  iconEmoji,
  className = '',
}) => {
  const iconComponents = {
    award: <Award className="w-8 h-8" />,
    shield: <Shield className="w-8 h-8" />,
    check: <CheckCircle className="w-8 h-8" />,
  };

  return (
    <div
      className={`bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border-2 border-[#eee8ef] hover:border-[#008fc4] ${className}`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="text-[#e0a503] mb-4">
          {iconEmoji ? (
            <span className="text-5xl">{iconEmoji}</span>
          ) : (
            iconComponents[icon] || iconComponents.award
          )}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
};
